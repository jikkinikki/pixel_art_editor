import { Frame } from "./Frame.js";
import { Renderer } from "./renderer.js";
import { createElem, addListeners } from "../utils/common_functions.js";

export class LayerFrameHandler {

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer) {

        this.totLayers = 0;

        this.frames = [new Frame(renderer)];
        // this.frames = [new Frame(renderer), new Frame(renderer), new Frame(renderer), new Frame(renderer), new Frame(renderer), new Frame(renderer)];
        this.currFrameTime = 0;
        this.isPlayingFrames = false;
        this.playFramesInterval = "";
        this.renderer = renderer;

        this.addLayer("1");
        // this.addLayer("2");
        // this.addLayer("3");
        // this.playFrames();
    }

    addFrame() {

        const newFrame = new Frame(this.renderer);

        for (let i = 0; i < this.totLayers; i++) {

            newFrame.addLayer(this.frames[0].layers[i].layerName);
        }

        this.frames.push(newFrame);
        this.updateFramesNLayersDiv();
    }

    playFrames() {

        this.isPlayingFrames = true;
        const layerFrameHandler = this;
        const loopDuration = 1000 / 60;

        this.playFramesInterval = setInterval(() => {

            layerFrameHandler.currFrameTime += loopDuration;

            const currentFrame = layerFrameHandler.renderer.imageModifier.currentFrame;

            if (layerFrameHandler.frames[currentFrame].duration < layerFrameHandler.currFrameTime) {

                const nextFrameIndex = currentFrame == layerFrameHandler.frames.length - 1 ? 0 : currentFrame + 1;
                layerFrameHandler.currFrameTime = 0;
                layerFrameHandler.renderer.imageModifier.setCurrFrame(nextFrameIndex);
            }

        }, loopDuration);
    }

    stopPlayingFrames() {

        this.isPlayingFrames = false;
        clearInterval(this.playFramesInterval);
    }

    addLayer(name) {

        this.totLayers++;

        for (let i = 0; i < this.frames.length; i++) {

            this.frames[i].addLayer(name);
        }

        this.updateFramesNLayersDiv();
    }

    updateFramesNLayersDiv() {

        // console.log("upd frames and layers");

        const framesNLayers = document.getElementById("layers-and-frames");

        framesNLayers.innerHTML = "";

        const imageModifier = this.renderer.imageModifier;

        for (let layerI = -1; layerI < this.totLayers; layerI++) {

            const layerClasses = layerI == imageModifier.currentLayer ? ["curr-frame-mark"] : [];
            const layerDiv = createElem("div", "", framesNLayers, "", layerClasses);
            const layerName = layerI == -1 ? "layers" : this.frames[0].layers[layerI].layerName;
            createElem("div", layerName, layerDiv, "", []);

            if (layerI != -1)
                addListeners(layerDiv, ["mousemove", "mousedown"],
                    e => {
                        if (imageModifier.currentLayer == layerI || e.buttons == 0)
                            return;

                        imageModifier.setCurrLayer(layerI);
                    });

            for (let frameI = 0; frameI < this.frames.length; frameI++) {

                const classes = frameI == imageModifier.currentFrame ? ["curr-frame-mark"] : []
                const frameDiv = layerI == -1 ? createElem("div", frameI, layerDiv, "", []) : createElem("div", "", layerDiv, "", classes);

                if (layerI != -1)
                    createElem("div", "", frameDiv, "", ["frame-dot-empty"]);

                frameDiv.addEventListener("click", () => {
                    imageModifier.setCurrFrame(frameI);
                })
            }
        }
    }
}