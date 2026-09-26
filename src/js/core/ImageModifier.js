import { Renderer } from "./renderer.js";
import { TempLayer } from "../assists/TempLayer.js";
import { colorManager, colorMethods } from "../init/on_page_load.js";

/**
 * @typedef {import('./Brush.js').BrushColor} BrushColor
 */

export default class ImageModifier {

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer) {

        this.renderer = renderer;
        this.tempLayer = new TempLayer(renderer);

        this.currentFrame = 0;
        this.currentLayer = 0;
    }

    modifyPixels(targetPixels) {

        for (const pixel of targetPixels) {

        }

        this.renderer.reDrawPixels()
    }

    getActiveFrame() {

        return this.renderer.layerFrameHandler.frames[this.currentFrame];
    }

    getActiveLayer() {

        return this.getActiveFrame().layers[this.currentLayer];
    }

    setCurrFrame(frameIndex) {

        this.currentFrame = frameIndex;
        this.renderer.layerFrameHandler.updateFramesNLayersDiv();
        this.renderer.revalidateCanvas();
    }

    setCurrLayer(layerIndex) {

        this.currentLayer = layerIndex;
        this.renderer.layerFrameHandler.updateFramesNLayersDiv();
    }

    nextFrame() {

        const frames = this.renderer.layerFrameHandler.frames;
        const nextIndex = this.currentFrame == frames.length - 1 ? 0 : this.currentFrame + 1;

        this.setCurrFrame(nextIndex);
    }

    previousFrame() {

        const frames = this.renderer.layerFrameHandler.frames;
        const prevIndex = this.currentFrame == 0 ? frames.length - 1 : this.currentFrame - 1;

        this.setCurrFrame(prevIndex);
    }

    /**
     * @param {{x: number, y: number}[]} pixels
     * @param {BrushColor} color
     * @param {boolean} [temp]
     */
    modifyPixelsInCurrLayer(pixels, color, temp) {

        temp = temp || false;

        this.tempLayer.clear();

        if (temp) {

            this.tempLayer.setPixels(pixels

                .filter(pixelData => this.renderer.checkIfPosInCanvas(pixelData.x, pixelData.y))
                .map(pixelData => ({ x: pixelData.x, y: pixelData.y, color })));

            return;
        }

        this.renderer.canvasHistory.newUndoActionType = "changePixelColor";

        for (const pixelData of pixels) {

            this.renderer.canvasHistory.addPixelForUndo({ x: pixelData.x, y: pixelData.y }, this.getActiveLayer());

            if (this.renderer.checkIfPosInCanvas(pixelData.x, pixelData.y)) {

                this.getActiveLayer().modifyPixelColor(pixelData, color);
                this.renderer.redrawPixel(pixelData.x, pixelData.y);
            }
        }

        if (colorMethods.checkIfSameColors(color, colorMethods.getEmptyColor())) {

            this.tempLayer.outline.setPixels(pixels);
            this.tempLayer.outline.draw();
        }
    }

    fillLayer(startPos) {

        startPos = this.renderer.mouseToPixelPos(startPos);

        if (this.renderer.checkIfPosInCanvas(startPos.x, startPos.y))
            this.getActiveLayer().fillArea(startPos.x, startPos.y, true);

        this.renderer.revalidateCanvas();
    }

    selectArea(pos, layer) {

        const gridStart = this.renderer.mouseToPixelPos({ x: pos.x, y: pos.y });

        layer.selectArea(gridStart, true);
        this.renderer.revalidateCanvas();
    }

    getColor(x, y) {

        x = Math.floor(x / this.renderer.scale);
        y = Math.floor(y / this.renderer.scale);

        if (this.renderer.checkIfPosInCanvas(x, y))
            return this.getActiveLayer().getPixelColor({ x, y });

        return colorManager._currColor;
    }
}
