class PaintCanvas {

    constructor(width, height, canvasHolder) {

        this.width = width;
        this.height = height;
        this.scale = 1;
        this.offsetX = 0;
        this.offsetY = 0;
        this.mousePos = { x: 0, y: 0 };
        this.mouseLeftDown = false;
        this.setupCanvas(canvasHolder);
        this.currFrame = 0;
        this.currLayer = 0;
        this.totLayers = 0;

        this.frames = [new Frame(this), new Frame(this), new Frame(this), new Frame(this), new Frame(this), new Frame(this)];
        this.currFrameTime = 0;
        this.isPlayingFrames = false;
        this.playFramesInterval = "";

        this.addLayer("layer 1");
        this.ctx = this.canvas.getContext("2d");

        this.grid = new Grid(this);
        // this.pen = new Pen("square", 5, 5);
        this.pen = new Pen("circle", 2, 0, this);
        this.eraser = new Pen("circle", 6, 0, this);
        this.canvasHistory = new CanvasHistory(this);
        this.selection = new Selection(this);
        this.inputHandler = new InputHandler(this);

        this.changeScale(25);

        this.addLayer("a");
        this.addLayer("b");
        // this.playFrames();
    }

    playFrames() {

        this.isPlayingFrames = true;
        const paintCanvas = this;
        const loopDuration = 1000 / 60;

        this.playFramesInterval = setInterval(() => {

            paintCanvas.currFrameTime += loopDuration;

            if (paintCanvas.frames[paintCanvas.currFrame].duration < paintCanvas.currFrameTime) {

                const nextFrameIndex = paintCanvas.currFrame == paintCanvas.frames.length - 1 ? 0 : paintCanvas.currFrame + 1;
                paintCanvas.currFrameTime = 0;
                paintCanvas.setCurrFrame(nextFrameIndex);
            }

        }, loopDuration);
    }

    setCurrFrame(frameIndex) {

        this.currFrame = frameIndex;
        this.updateFramesNLayersDiv();
        this.revalidateCanvas();
    }

    addLayer(name) {

        this.totLayers++;

        for (let i = 0; i < this.frames.length; i++) {

            this.frames[i].addLayer(name);
        }

        this.updateFramesNLayersDiv();
    }

    updateFramesNLayersDiv() {

        const framesNLayers = document.getElementById("layers-and-frames");

        framesNLayers.innerHTML = "";


        for (let layerI = -1; layerI < this.totLayers; layerI++) {


            const layerClasses = layerI == this.currLayer ? ["curr-frame-mark"] : [];

            const layerDiv = createElem("div", "", framesNLayers, "", layerClasses);

            const layerName = layerI == -1 ? "layers" : this.frames[0].layers[layerI].layerName;

            createElem("div", layerName, layerDiv, "", []);
            const paintCanvas = this;

            if (layerI != -1)
                layerDiv.addEventListener("click", () => {
                    paintCanvas.currLayer = layerI;
                    this.updateFramesNLayersDiv();
                });

            for (let frameI = 0; frameI < this.frames.length; frameI++) {

                // if (layerI == -1)
                // layerDiv.addEventListener("click", () => { paintCanvas.addLayer(`layer ${paintCanvas.totLayers + 1}`) });


                const classes = frameI == this.currFrame ? ["curr-frame-mark"] : []

                const frameDiv = layerI == -1 ? createElem("div", frameI, layerDiv, "", []) : createElem("div", "", layerDiv, "", classes);

                if (layerI != -1)
                    createElem("div", "", frameDiv, "", ["frame-dot-empty"]);

                frameDiv.addEventListener("click", () => {

                    this.setCurrFrame(frameI);
                })
            }
        }
    }

    getActiveLayer() {

        return this.frames[this.currFrame].layers[this.currLayer];
    }

    changeScale(newScale) {

        this.scale = newScale;
        this.canvas.style.width = (this.width * newScale) + "px";
        this.canvas.style.height = (this.height * newScale) + "px";

        this.canvas.width = this.width * newScale;
        this.canvas.height = this.height * newScale;
        // this.ctx = this.canvas.getContext("2d");

        this.revalidateCanvas();
    }

    modifyPixelColorInCurrLayer(x, y) {

        x = Math.floor(x / this.scale);
        y = Math.floor(y / this.scale);

        this.getActiveLayer().modifyPixelColor(x, y);
        this.revalidatePixel(x, y);
    }

    modifyColorWithBrushInCurrLayer(xStart, yStart) {

        xStart = Math.floor((xStart / this.scale - this.pen.width / 2));
        yStart = Math.floor((yStart / this.scale - this.pen.height / 2));

        const pixelsToMod = this.pen.getCoveredPixels(xStart, yStart);

        for (const pixelData of pixelsToMod) {

            if (pixelData.x >= 0 && pixelData.x < this.width && pixelData.y >= 0 && pixelData.y < this.height)
                this.getActiveLayer().modifyPixelColor(pixelData.x, pixelData.y);
        }

        for (const pixelData of pixelsToMod)
            if (pixelData.x >= 0 && pixelData.x < this.width && pixelData.y >= 0 && pixelData.y < this.height)
                this.revalidatePixel(pixelData.x, pixelData.y);
    }

    checkIfPosGrid(x, y){


    }

    clearColorWithBrushInCurrLayer(xStart, yStart) {

        xStart = Math.floor((xStart / this.scale - this.pen.width / 2));
        yStart = Math.floor((yStart / this.scale - this.pen.height / 2));

        const pixelsToMod = this.eraser.getCoveredPixels(xStart, yStart);

        for (const pixelData of pixelsToMod) {

            if (pixelData.x >= 0 && pixelData.x < this.width && pixelData.y >= 0 && pixelData.y < this.height)
                this.getActiveLayer().clearPixelColor(pixelData.x, pixelData.y);
        }

        for (const pixelData of pixelsToMod)
            if (pixelData.x >= 0 && pixelData.x < this.width && pixelData.y >= 0 && pixelData.y < this.height)
                this.revalidatePixel(pixelData.x, pixelData.y);
    }

    clearPixelColorInCurrLayer(x, y) {

        x = Math.floor(x / this.scale);
        y = Math.floor(y / this.scale);

        this.getActiveLayer().clearPixelColor(x, y);
        this.revalidatePixel(x, y);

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

    fillLayer(x, y) {

        x = Math.floor(x / this.scale);
        y = Math.floor(y / this.scale);

        this.getActiveLayer().fillArea(x, y, true);
        // this.revalidatePixel(x, y);
        this.revalidateCanvas();

    }

    getColor(x, y) {

        x = Math.floor(x / this.scale);
        y = Math.floor(y / this.scale);

        return this.getActiveLayer().pixelArray[x][y]._color;
    }

    revalidatePixel(x, y) {

        this.ctx.clearRect(x * this.scale, y * this.scale, this.scale, this.scale);


        for (const layer of this.frames[this.currFrame].layers) {

            layer.redrawPixel(x, y);
        }

        this.grid.drawGrid();

    }

    revalidateCanvas() {

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (const layer of this.frames[this.currFrame].layers) {

            layer.redraw();
        }

        this.grid.drawGrid();

    }

    setupCanvas(canvasHolder) {

        const canvas = createElem("canvas", "", canvasHolder, "", []);
        this.canvas = canvas;

        canvas.addEventListener("wheel", e => {

            let newScale = Math.sign(e.deltaY) > 0 ? 1 + Math.abs(this.scale * 1.3) : Math.abs(this.scale * (1 / 1.3)) - 1;

            newScale = clamp(newScale, 1, 100);

            this.changeScale(newScale);
        });

        canvas.addEventListener("mousedown", e => {

            this.mouseLeftDown = true;
            this.onMouseMove(canvas, e);
        });

        canvas.addEventListener("mouseup", e => {

            this.mouseLeftDown = false;
        });

        canvas.addEventListener("mousemove", e => {

            this.onMouseMove(canvas, e);
        })

        canvas.addEventListener("mouseup", e => {

            this.mouseLeftDown = false;
        });

        canvas.addEventListener("mousemove", e => {

            this.onMouseMove(canvas, e);
        })

        document.addEventListener("keydown", e => {

            this.inputHandler.updInput(e.key, true)
        });

        document.addEventListener("keyup", e => {

            this.inputHandler.updInput(e.key, false)
        });

    }

    onMouseMove(canvas, e) {

        this.mousePos = getMousePos(canvas, e);


        if (!this.mouseLeftDown)
            return;

        if (toolBox.checkIfTool("pen")) {

            this.modifyColorWithBrushInCurrLayer(this.mousePos.x, this.mousePos.y);
        }
        else if (toolBox.checkIfTool("eraser")) {

            this.clearColorWithBrushInCurrLayer(this.mousePos.x, this.mousePos.y);
        } else if (toolBox.checkIfTool("fill")) {

            this.fillLayer(this.mousePos.x, this.mousePos.y);
        }

        if (toolBox.checkIfTool("color_picker")) {

            const color = this.getColor(this.mousePos.x, this.mousePos.y);
            console.log("pick");

            if (color.isColor) {

                console.log("color upd");
                colorManager.currColor = color;
            }
        }
    }
}