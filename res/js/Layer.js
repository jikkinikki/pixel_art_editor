class Layer {

    constructor(layerName, paintCanvas) {

        this.layerName = layerName;
        this.paintCanvas = paintCanvas;

        this.pixelArray = [];

        for (let x = 0; x < paintCanvas.height; x++) {

            const currRow = [];

            for (let y = 0; y < paintCanvas.width; y++) {

                currRow.push(new Pixel(x, y, paintCanvas));
            }

            this.pixelArray.push(currRow);
        }
    }

    modifyPixelColor(x, y) {

        this.pixelArray[x][y].changeColor(colorManager.currColor);
    }

    clearPixelColor(x, y) {

        this.pixelArray[x][y].changeColor(new Color(0, 0, 0, 1).setToNoColor());
    }

    fillArea(startX, startY, continous) {

        const startColor = this.pixelArray[startX][startY]._color;

        if (!continous) {

            for (let x = 0; x < paintCanvas.height; x++) {

                for (let y = 0; y < paintCanvas.width; y++) {

                    if (this.pixelArray[x][y]._color.checkIfSame(startColor))
                        this.modifyPixelColor(x, y);

                }
            }
            return;
        }

        const neighbours = [this.pixelArray[startX][startY]];
        const checkedPixels = [neighbours[0]];

        for (let i = 0; i < 10000; i++) {

            const currPix = neighbours.shift();

            //console.log(currPix, i);
            this.modifyPixelColor(currPix.x, currPix.y);

            const x = currPix.x;
            const y = currPix.y;


            const leftNeigh = currPix.x > 0 ? this.pixelArray[x - 1][y] : "null";
            if (leftNeigh != "null" && leftNeigh._color.checkIfSame(startColor) && !checkedPixels.includes(leftNeigh)) {

                neighbours.push(leftNeigh);
                checkedPixels.push(leftNeigh);
            }

            const rightNeigh = currPix.x < this.paintCanvas.width - 1 ? this.pixelArray[x + 1][y] : "null";
            if (rightNeigh != "null" && rightNeigh._color.checkIfSame(startColor) && !checkedPixels.includes(rightNeigh)) {

                neighbours.push(rightNeigh);
                checkedPixels.push(rightNeigh);
            }

            const belowNeigh = currPix.y > 0 ? this.pixelArray[x][y - 1] : "null";
            if (belowNeigh != "null" && belowNeigh._color.checkIfSame(startColor) && !checkedPixels.includes(belowNeigh)) {

                neighbours.push(belowNeigh);
                checkedPixels.push(belowNeigh);
            }

            const aboveNeigh = currPix.y < this.paintCanvas.height - 1 ? this.pixelArray[x][y + 1] : "null";
            if (aboveNeigh != "null" && aboveNeigh._color.checkIfSame(startColor) && !checkedPixels.includes(aboveNeigh)) {

                neighbours.push(aboveNeigh);
                checkedPixels.push(aboveNeigh);
            }

            if (neighbours.length == 0)
                break;
        }
    }

    redrawPixel(x, y){

        this.pixelArray[x][y].drawPixel();
    }

    redraw() {

        for (const pixelList of this.pixelArray) {

            for (const pixel of pixelList) {

                pixel.drawPixel();
            }
        }
    }
}