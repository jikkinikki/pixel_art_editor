import { LayerFrameHandler } from "./LayerFrameHandler.js";
import ImageModifier from "./ImageModifier.js";
import { Grid } from "../assists/Grid.js";
import { CanvasHistory } from "./CanvasHistory.js";
import { Selection } from "../tools/Selection.js";
import { createElem, toPosDict, clamp } from "../utils/common_functions.js";
import { toolBox, inputHandler, colorManager } from "../init/on_page_load.js";

export class Renderer {

    constructor(width, height, canvasHolder) {

        this.width = width;
        this.height = height;
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this._setupCanvas(canvasHolder);
        this.imageModifier = new ImageModifier(this);
        this.layerFrameHandler = new LayerFrameHandler(this);

        // this.lastPixelModOrigin = this.mouseToPixelPos(this.lastMousePos);

        this.ctx = this.canvas.getContext("2d");

        this.grid = new Grid(this);
        this.canvasHistory = new CanvasHistory(this);
        this.selection = new Selection(this);
        // this.inputHandler = new InputHandler(this);
        this._setScale(12);

    }

    reDrawFrame(frame){


    }

    drawLayer(layer){


    }

    mouseToPixelPos(mousePos) {

        const pixelPos = {

            x: Math.floor(mousePos.x / this.scale),
            y: Math.floor(mousePos.y / this.scale)
        }

        return this._checkIfPosInGrid(pixelPos) ? pixelPos : null;
    }


    _setScale(newScale) {

        this.scale = newScale;
        this.canvas.style.width = (this.width * newScale) + "px";
        this.canvas.style.height = (this.height * newScale) + "px";
        this.canvas.width = this.width * newScale;
        this.canvas.height = this.height * newScale;
        this.revalidateCanvas();
    }

    /**
     * Resizes the canvas to newWidth x newHeight, keeping existing pixels
     * (cropped or padded transparently, anchored to the top-left) across every
     * frame and layer.
     */
    resizeCanvas(newWidth, newHeight) {

        const oldWidth = this.width;
        const oldHeight = this.height;

        for (const frame of this.layerFrameHandler.frames) {

            for (const layer of frame.layers) {

                layer.resize(oldWidth, oldHeight, newWidth, newHeight);
            }
        }

        this.width = newWidth;
        this.height = newHeight;

        this.selection.currSelection = [];
        this.selection.currCalculatedSelection = {};

        this._setScale(this.scale);
    }

    smoothChangeScale(dir) {

        let newScale = Math.sign(dir) < 0 ? 1 + Math.abs(this.scale * 1.3) : Math.abs(this.scale * (1 / 1.3)) - 1;
        newScale = clamp(newScale, 1, 100);
        this._setScale(Math.round(newScale));
    }

    checkIfPosInCanvas(x, y) {

        return (x >= 0 && x < this.width && y >= 0 && y < this.height);
    }

    _checkIfPosInGrid(pos) {

        return (pos.x >= 0 && pos.x < this.width * this.scale && pos.y >= 0 && pos.y < this.height * this.scale);
    }

    redrawPixel(x, y) {

        this.ctx.clearRect(x * this.scale, y * this.scale, this.scale, this.scale);

        for (const layer of this.imageModifier.getActiveFrame().layers) {

            if (this.checkIfPosInCanvas(x, y))
                layer.redrawPixel(toPosDict(x, y));
        }

        this.imageModifier.tempLayer.redrawPixel(toPosDict(x, y));

        this.grid.drawGrid();
        this.selection.redrawPixel(this.ctx, this.scale, { x: x, y: y });
    }

    revalidateCanvas() {

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (const layer of this.imageModifier.getActiveFrame().layers) {

            layer.redraw();
        }

        this.imageModifier.tempLayer.draw();

        this.grid.drawGrid();
        this.selection.displaySelection(this.ctx, this.scale);
    }

    _setupCanvas(canvasHolder) {

        const canvas = createElem("canvas", "", canvasHolder, "", []);
        canvas.style.position = "absolute";
        canvas.style.top = "0px";
        canvas.style.left = "0px";
        this.canvas = canvas;
    }

    // onEvent() {

    //     const mousePos = inputHandler.mousePos;

    //     toolBox.currentTool.onHover(mousePos, this);

    //     // -----------------------------------------------------------------------------------------------
    //     if (!inputHandler._getIsDown("mouse0"))
    //         return;
    // }
}