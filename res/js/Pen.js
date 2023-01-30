class Pen {

    constructor(shape, width, height, paintCanvas) {

        this.paintCanvas = paintCanvas;

        this.shapes = [

            "circle",
            "square",
            "custom"
        ];

        this.setShape(shape);

        this.width = width;
        this.height = height || width;
    }

    changeSize(newWidth, newHeight){

        this.width = newWidth;
        this.height = newHeight;
    }

    setShape(shape) {

        if (this.shapes.includes(shape))
            this._shape = shape;
        else
            console.trace("shape does not exist");
    }

    getCoveredPixels(xStart, yStart) {

        const pixelsList = [];

        if (this._shape == "square") {

            for (let x = 0; x < this.width; x++) {

                for (let y = 0; y < this.height; y++) {

                    pixelsList.push({

                        x: xStart + x,
                        y: yStart + y
                    })
                }
            }
        }
        else if (this._shape == "circle") {

            for (let x = 0; x < this.width; x++) {

                for (let y = 0; y < this.width; y++) {

                    pixelsList.push({

                        x: xStart + x,
                        y: yStart + y
                    })
                }
            }

            for (let r = pixelsList.length - 1; r >= 0; r--) {
                const pixelData = pixelsList[r];

                const deltaX = pixelData.x - xStart - this.width / 2;
                const deltaY = pixelData.y - yStart - this.width / 2;
                const distFromCenter = (deltaX) ** 2 + (deltaY) ** 2;

                if (distFromCenter > (this.width/2 - 0.5) **2) {

                    pixelsList.splice(r, 1);
                }
            }
        }

        return pixelsList;
    }
}