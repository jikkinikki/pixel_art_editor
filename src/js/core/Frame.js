import { Layer } from "./Layer.js";
import { Renderer } from "./renderer.js";

export class Frame{

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer){

        this.renderer = renderer;
        this.layers = [];
        this.duration = 100;

        // console.log(Date.now());

        for (let i = 0; i < renderer.totLayers; i++) {

            this.layers.push(new Layer("", renderer))
        }
    }

    addLayer(layerName){

        this.layers.push(new Layer(layerName, this.renderer))
    }
}