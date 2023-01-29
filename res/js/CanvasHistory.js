class CanvasHistory {

    constructor(paintCanvas) {

        this._history = [];
        this._index = -1;
        this.paintCanvas = paintCanvas;
    }

    moveBack() {

        this._index = Math.max(0, this._index - 1)
    }

    moveForward() {

        this._index = Math.min(this._history, this._index + 1)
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
}