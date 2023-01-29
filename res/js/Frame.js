class Frame{

    constructor(paintCanvas){

        this.paintCanvas = paintCanvas;
        this.layers = [];
        this.duration = 100;

        for (let i = 0; i < paintCanvas.totLayers; i++) {
            
            this.layers.push(new Layer("", paintCanvas))
        }
    }

    addLayer(layerName){

        this.layers.push(new Layer(layerName, this.paintCanvas))
    }
}