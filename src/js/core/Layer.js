import { toPosDict, clamp } from "../utils/common_functions.js";
import { colorMethods, colorManager, pixelMethods } from "../init/on_page_load.js";
import { Renderer } from "./renderer.js";

export class Layer {

    /**
     * @param {string} layerName
     * @param {Renderer} renderer
     */
    constructor(layerName, renderer) {

        this.layerName = layerName;
        this.renderer = renderer;

        this.pixelsCount = renderer.width * renderer.height;

        this.RGBColors = new Uint8Array(this.pixelsCount * 3);
        this.opacitys = new Uint16Array(this.pixelsCount);

        let size = this.RGBColors.length + this.opacitys.length * 2;
        console.log("size per layer:", Math.floor(size / 1032 / 1032 * 100) / 100, "MB");
    }

    /**
     * Reallocates the pixel arrays for a new canvas size, copying over the
     * overlapping top-left region (cropping or padding transparently as needed).
     * Takes the old dimensions explicitly since this runs before renderer.width/height
     * are updated to the new size.
     */
    resize(oldWidth, oldHeight, newWidth, newHeight) {

        const newPixelsCount = newWidth * newHeight;
        const newRGBColors = new Uint8Array(newPixelsCount * 3);
        const newOpacitys = new Uint16Array(newPixelsCount);

        const copyWidth = Math.min(oldWidth, newWidth);
        const copyHeight = Math.min(oldHeight, newHeight);

        for (let y = 0; y < copyHeight; y++) {

            for (let x = 0; x < copyWidth; x++) {

                const oldRGBIndex = (y * oldWidth + x) * 3;
                const oldAlphaIndex = y * oldWidth + x;
                const newRGBIndex = (y * newWidth + x) * 3;
                const newAlphaIndex = y * newWidth + x;

                newRGBColors[newRGBIndex] = this.RGBColors[oldRGBIndex];
                newRGBColors[newRGBIndex + 1] = this.RGBColors[oldRGBIndex + 1];
                newRGBColors[newRGBIndex + 2] = this.RGBColors[oldRGBIndex + 2];
                newOpacitys[newAlphaIndex] = this.opacitys[oldAlphaIndex];
            }
        }

        this.RGBColors = newRGBColors;
        this.opacitys = newOpacitys;
        this.pixelsCount = newPixelsCount;
    }

    getPixelColor(pos) {

        this._traceIfBadPos(pos);

        const startIndexRGB = this._posToRBGIndex(pos);
        const startIndexA = this._posToAlphaIndex(pos);

        return colorMethods.getNewColor(this.RGBColors[startIndexRGB], this.RGBColors[startIndexRGB + 1], this.RGBColors[startIndexRGB + 2], this.opacitys[startIndexA]);
    }

    _setPixelColor(pos, color) {

        this._traceIfBadPos(pos);

        const startIndexRGB = this._posToRBGIndex(pos);
        const startIndexA = this._posToAlphaIndex(pos);

        this.RGBColors[startIndexRGB] = color.rgb[0];
        this.RGBColors[startIndexRGB + 1] = color.rgb[1];
        this.RGBColors[startIndexRGB + 2] = color.rgb[2];
        this.opacitys[startIndexA] = color.a[0];
    }

    _posToRBGIndex(pos) {

        this._traceIfBadPos(pos);
        return (pos.y * this.renderer.width + pos.x) * 3;
    }

    _posToAlphaIndex(pos) {

        this._traceIfBadPos(pos);
        return pos.y * this.renderer.width + pos.x;
    }

    modifyPixelColor(pos, color) {

        this._traceIfBadPos(pos);
        this._setPixelColor(pos, color);
    }

    selectArea(startPos, continous) {

        this._traceIfBadPos(startPos);
        this.renderer.selection.currSelection = [];

        const startColor = this.getPixelColor(startPos);

        if (!continous) {

            for (let x = 0; x < this.renderer.height; x++)
                for (let y = 0; y < this.renderer.width; y++)
                    if (colorMethods.checkIfSameColors(this.getPixelColor(toPosDict(x, y)), startColor))
                        this.renderer.selection._currSelection.push(toPosDict(x, y));

            this.renderer.selection.calculateSelection();
            return;
        }

        const neighbours = [
            startPos
        ];

        const checkedPixels = [neighbours[0]];

        for (let i = 0; i < 10000; i++) {

            const currPixDict = neighbours.shift();

            if (colorMethods.checkIfSameColors(this.getPixelColor(currPixDict), startColor)) {

                this.renderer.selection.currSelection.push(currPixDict);

                const neighboursPoses = pixelMethods.getNeighourPoses(currPixDict, "sides");

                for (let i = 0; i < neighboursPoses.length; i++) {
                    const neighbourPos = neighboursPoses[i];

                    if (neighbourPos.x != clamp(neighbourPos.x, 0, canvas.width - 1) || neighbourPos.y != clamp(neighbourPos.y, 0, canvas.height - 1))
                        continue;

                    const validNeighbour = JSON.stringify(neighbourPos);

                    if (checkedPixels.includes(validNeighbour))
                        continue;

                    checkedPixels.push(validNeighbour);

                    neighbours.push(neighbourPos);
                }
            }

            if (neighbours.length == 0)
                break;
        }

        this.renderer.selection.calculateSelection();
    }

    fillArea(startX, startY, continous) {

        // const startColor = pixelMethods.getColorFromPixel(this.pixelArray[startX][startY], false);
        const startColor = this.getPixelColor(toPosDict(startX, startY, false));

        if (!continous) {

            for (let x = 0; x < this.renderer.height; x++) {
                for (let y = 0; y < this.renderer.width; y++) {

                    if (colorMethods.checkIfSameColors(pixelMethods.getColorFromPixel(this.pixelArray[x][y], false), startColor)) {

                        this.modifyPixelColor(x, y, colorManager._currColor);
                    }
                }
            }
            return;
        }

        const width = this.renderer.width;
        const height = this.renderer.height;
        const fillColor = colorManager._currColor;
        const startIndex = startY * width + startX;

        if (!this._pixelMatchesColor(startIndex, startColor))
            return;

        // Flat, index-based BFS: a typed-array visited set and a read-pointer
        // queue avoid the O(n) Array.shift()/includes() cost that made this
        // effectively O(n^2) for large fills.
        const visited = new Uint8Array(width * height);
        const queue = new Int32Array(width * height);
        let queueLength = 0;
        let readPos = 0;

        visited[startIndex] = 1;
        queue[queueLength++] = startIndex;

        while (readPos < queueLength) {

            const index = queue[readPos++];
            const x = index % width;
            const y = (index - x) / width;

            this.modifyPixelColor(toPosDict(x, y), fillColor);

            if (x > 0)
                queueLength = this._tryQueueNeighbour(index - 1, startColor, visited, queue, queueLength);

            if (x < width - 1)
                queueLength = this._tryQueueNeighbour(index + 1, startColor, visited, queue, queueLength);

            if (y > 0)
                queueLength = this._tryQueueNeighbour(index - width, startColor, visited, queue, queueLength);

            if (y < height - 1)
                queueLength = this._tryQueueNeighbour(index + width, startColor, visited, queue, queueLength);
        }
    }

    /**
     * @param {number} index
     * @param {import('./Brush.js').BrushColor} startColor
     * @param {Uint8Array} visited
     * @param {Int32Array} queue
     * @param {number} queueLength
     */
    _tryQueueNeighbour(index, startColor, visited, queue, queueLength) {

        if (visited[index])
            return queueLength;

        visited[index] = 1;

        if (this._pixelMatchesColor(index, startColor))
            queue[queueLength++] = index;

        return queueLength;
    }

    /**
     * @param {number} index
     * @param {import('./Brush.js').BrushColor} color
     */
    _pixelMatchesColor(index, color) {

        const rgbIndex = index * 3;

        return this.RGBColors[rgbIndex] == color.rgb[0] &&
            this.RGBColors[rgbIndex + 1] == color.rgb[1] &&
            this.RGBColors[rgbIndex + 2] == color.rgb[2] &&
            this.opacitys[index] == color.a[0];
    }

    pixelToColorString(pos) {

        const color = this.getPixelColor(pos);
        return `rgba(${color.rgb[0]}, ${color.rgb[1]}, ${color.rgb[2]}, ${color.a[0] / 255})`
    }

    redrawPixel(pos) {

        this._traceIfBadPos(pos);

        const alphaIndex = this._posToAlphaIndex(pos);
        const opacity = this.opacitys[alphaIndex];
        let scale = this.renderer.scale;

        //if the pixel is fully transparent
        if (opacity == 0)
            return;

        let startIndex = this._posToRBGIndex(pos);
        const color = `rgba(${this.RGBColors[startIndex]}, ${this.RGBColors[startIndex + 1]}, ${this.RGBColors[startIndex + 2]}, ${opacity / 255})`;

        this.renderer.ctx.fillStyle = color;
        this.renderer.ctx.fillRect(pos.x * scale, pos.y * scale, scale, scale);
    }

    redrawPixelsInList(list) {

        for (const pixelDict of list) {

            this.redrawPixel(pixelDict);
        }
    }

    redraw() {

        for (let x = 0; x < this.renderer.width; x++) {

            for (let y = 0; y < this.renderer.height; y++) {

                this.redrawPixel(toPosDict(x, y));
            }
        }
    }

    _traceIfBadPos(pos) {

        if (!this._isValidPos(pos))
            console.trace("bad pos format:", pos);
    }

    _isValidPos(pos) {

        return (typeof pos.x == "number" && typeof pos.y == "number");
    }
}