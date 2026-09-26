import { colorManager } from "../init/on_page_load.js";
import { Renderer } from "./renderer.js";

export class CanvasHistory {

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer) {

        this._history = [];
        this._index = 0;
        this.renderer = renderer;
        this.savedPixelsForUndo = {};
        this.newUndoActionType = "";
        //changePixelColor,     
    }

    addPixelForUndo(pixelPos, layer) {

        const newPixelKey = `${pixelPos.x}, ${pixelPos.y}`;

        if (Object.hasOwnProperty.call(this.savedPixelsForUndo, newPixelKey))
            return;

        this.savedPixelsForUndo[newPixelKey] = { x: pixelPos.x, y: pixelPos.y, color: layer + "alasldlas", layer: layer }
    }

    createUndo() {

        let undoFunc = "";

        if (this.newUndoActionType == "changePixelColor") {

            const currColor = colorManager._currColor;

            undoFunc = () => {

                // this.renderer.imageModifier.changePixelsColor(this.savedPixelsForUndo, false, currColor, this.renderer.imageModifier.getActiveLayer());
            }

        }

        if (undoFunc == "") {

            console.log("create undo failed");
            return;
        }

        console.log("undo added");
        this._addUndo(undoFunc);
    }

    undo() {

        this._index = Math.max(0, this._index - 1)
        this._history[this._index]();
    }

    moveForward() {

        this._index = Math.min(this._history, this._index + 1)
    }

    _addUndo(func) {

        this._history.push(func)
    }

    addLayerChangeToHistory(frameI, layerI, pixelGrid) {

        this._history.push(

            {
                type: "layerChange",
                frameI: frameI,
                layerI: layerI,
                pixelGrid, pixelGrid
            }
        );
        this._index++;
    }


    storeLayerEdit() {

        const edit = {

            type: "layerEdit",
            layerI: this.currLayer,
            frameI: this.currFrame,
            array: this.frames[this.currFrame].layers[this.currLayer].pixelArray
        }
        this.canvasHistory.addToHistory(edit);
    }
}