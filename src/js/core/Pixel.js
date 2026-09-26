import { colorMethods, colorManager } from "../init/on_page_load.js";

export class PixelMethods {

    constructor(x, y, paintCanvas) {

        // this.paintCanvas = paintCanvas;
        // this.x = x;
        // this.y = y;
        // this.paintCanvas = paintCanvas;
        // // this._color = new Color(0, 0, 0, 1);
        // this._color = new Color(0, 0, 0, 0).setToNoColor();
        // this._tempColor = "";
        // // console.log(this._color);
    }

    newPixel(x, y, paintCanvas) {

        return {
            _color_rgb: new Uint8Array([0, 0, 0]),
            _color_a: 0,
            // _color_isColor: false,

            _tempColor_rgb: new Uint8Array([0, 0, 0]),
            _tempColor_a: 0,
            // _tempColor_isColor: false,
        }
    }

    changeColor(pixel, newColor, temp) {

        // console.log(pixel);

        if (temp) {
            // pixel._tempColor = newColor;
            pixel._tempColor_rgb = new Uint8Array([newColor.r, newColor.g, newColor.b]);
            pixel._tempColor_a = newColor.a;
            // pixel._tempColor_isColor = newColor.isColor;

        }
        else {
            // if (!colorMethods.existingColors.includes(newColor))
            // colorMethods.existingColors.push(newColor);
            pixel._color_rgb = new Uint8Array([newColor.r, newColor.g, newColor.b]);
            pixel._color_a = newColor.a;
            // pixel._color_isColor = newColor.isColor;
            // pixel._color = newColor;
        }
    }

    checkIfHasColor(pixel) {

        return (pixel._color_rgb[0] != 0 && pixel._color_rgb[1] != 0 && pixel._color_rgb[2] != 0 && pixel._color_a != 0)
    }

    drawPixel(pixel, pixelX, pixelY, paintCanvas) {

        let scale = paintCanvas.scale;

        if (!pixel._color_isColor && (pixel._tempColor_rgb == "" || !pixel._tempColor_isColor)) {
            // if (!pixel._color_isColor && (pixel._tempColor_rgb == "" || !pixel._tempColor_isColor)) {

            return;
        }

        // const color = pixel._tempColor != "" ? pixel._tempColor : pixel._color;

        paintCanvas.ctx.fillStyle = colorMethods.getColorString(this.getColorFromPixel(pixel, this.pixelHaveTempColor(pixel)));
        paintCanvas.ctx.fillRect(pixelX * scale, pixelY * scale, scale, scale);
    }

    pixelHaveTempColor(pixel) {

        return (pixel._tempColor_rgb != "" && pixel._tempColor_isColor);
    }

    getColorFromPixel(pixel, temp) {

        if (temp || temp == undefined) {

            if (pixel._tempColor_rgb == "" || pixel._tempColor_rgb == undefined)
                return colorMethods.getNewColor(0, 0, 0, 0, false);

            return colorMethods.getNewColor(pixel._tempColor_rgb[0], pixel._tempColor_rgb[1], pixel._tempColor_rgb[2], pixel._tempColor_a, pixel._tempColor_isColor);
        }
        return colorMethods.getNewColor(pixel._color_rgb[0], pixel._color_rgb[1], pixel._color_rgb[2], pixel._color_a, pixel._color_isColor);
    }

    getNeighourPoses(currPixelPos, span) {

        let x = currPixelPos.x;
        let y = currPixelPos.y;

        const neighboursSides = [

            { x: x - 1, y: y },
            { x: x + 1, y: y },
            { x: x, y: y - 1 },
            { x: x, y: y + 1 },
        ]

        const neighboursCorners = [

            { x: x - 1, y: y - 1 },
            { x: x - 1, y: y + 1 },
            { x: x + 1, y: y - 1 },
            { x: x + 1, y: y + 1 },
        ]

        let neighboursPoses;

        switch (span) {

            case "sides":
                neighboursPoses = neighboursSides;
                break;

            case "corners":
                neighboursPoses = neighboursCorners;
                break;

            case "all":
                neighboursPoses = neighboursSides.concat(neighboursCorners);
                break;

            default:

                console.log("span type missing: ", span);
                break;
        }

        return neighboursPoses;
    }

    editNeighbours(startPos, executeOnPixel, setType) {

        const startColor = pixelMethods.getColorFromPixel(this.pixelArray[startX][startY], false);

        const neighbours = [
            {
                pixel: this.pixelArray[startPos.x][startPos.y],
                x: startPos.x,
                y: startPos.y
            }
        ];
        const checkedPixels = [neighbours[0]];

        for (let i = 0; i < 10000; i++) {

            const currPixDict = neighbours.shift();

            this.modifyPixelColor(currPixDict.x, currPixDict.y, colorManager._currColor);

            const x = currPixDict.x;
            const y = currPixDict.y;

            const neighboursPos = [

                { x: x - 1, y: y },
                { x: x + 1, y: y },
                { x: x, y: y - 1 },
                { x: x, y: y + 1 },
            ]

            for (let i = 0; i < neighboursPos.length; i++) {
                const neighbourPos = neighboursPos[i];

                if (neighbourPos.x < 0 || neighbourPos.x > this.paintCanvas.width - 1)
                    continue;

                if (neighbourPos.y < 0 || neighbourPos.y > this.paintCanvas.height - 1)
                    continue;

                const validNeighbour = this.pixelArray[currPixDict.x + neighbourPos.x][currPixDict.y + neighbourPos.y];

                if (checkedPixels.includes(validNeighbour))
                    continue;

                checkedPixels.push(validNeighbour);

                neighbours.push({

                    pixel: validNeighbour,
                    x: neighbourPos.x,
                    y: neighbourPos.y,
                });
            }

            if (neighbours.length == 0)
                break;
        }
    }
}