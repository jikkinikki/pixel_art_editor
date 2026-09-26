import { createElem } from "../utils/common_functions.js";
import { currCanvas } from "../init/on_page_load.js";

export class FrameLayerControls {

    constructor() {

        this.container = document.getElementById("frame-layer-controls");

        this._createButtons();
    }

    _createButtons() {

        const addLayerBtn = createElem("button", "add layer", this.container, "", []);
        addLayerBtn.addEventListener("click", () => this._addLayer());

        const addFrameBtn = createElem("button", "add frame", this.container, "", []);
        addFrameBtn.addEventListener("click", () => this._addFrame());

        const prevFrameBtn = createElem("button", "prev frame", this.container, "", []);
        prevFrameBtn.addEventListener("click", () => this._previousFrame());

        const nextFrameBtn = createElem("button", "next frame", this.container, "", []);
        nextFrameBtn.addEventListener("click", () => this._nextFrame());

        this.playBtn = createElem("button", "play", this.container, "", []);
        this.playBtn.addEventListener("click", () => this._togglePlay());
    }

    _addLayer() {

        const layerFrameHandler = currCanvas.layerFrameHandler;
        layerFrameHandler.addLayer(`layer ${layerFrameHandler.totLayers + 1}`);
    }

    _addFrame() {

        currCanvas.layerFrameHandler.addFrame();
    }

    _previousFrame() {

        currCanvas.imageModifier.previousFrame();
    }

    _nextFrame() {

        currCanvas.imageModifier.nextFrame();
    }

    _togglePlay() {

        const layerFrameHandler = currCanvas.layerFrameHandler;

        if (layerFrameHandler.isPlayingFrames) {

            layerFrameHandler.stopPlayingFrames();
            this.playBtn.innerText = "play";
        }
        else {

            layerFrameHandler.playFrames();
            this.playBtn.innerText = "stop";
        }
    }
}
