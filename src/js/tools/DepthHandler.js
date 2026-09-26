import { clamp } from "../utils/common_functions.js";

export class DepthHandler {

    constructor(paintCanvas) {

        this.paintCanvas = paintCanvas;
        this.depthMap = new Int16Array(paintCanvas.width * paintCanvas.height);
        this.shadowMap = new Int16Array(paintCanvas.width * paintCanvas.height);
        this.sunDir = Math.PI * 1.5;
        this.shadowHeight = 2;
    }

    changeDepthDepthMap(deltaChange) {

        this.newMap = new Int16Array(this.paintCanvas.width * this.paintCanvas.height);

        for (let i = 0; i < this.depthMap.length; i++) {

            if (this.depthMap[i] + deltaChange > 255 || this.depthMap[i] + deltaChange < 0) {

                console.log("depth map goes out of bonds");
                return;
            }

            this.newMap = this.depthMap[i] + deltaChange;
        }
        this.depthMap = this.newMap;
    }

    deltaChangePixelDepth(pixelIndex, delta) {

        this.setPixelDepth(pixelIndex, this.depthMap[pixelIndex] + delta);
    }

    setPixelDepth(pixelIndex, depth) {

        if (depth != clamp(depth, 0, 255)) {

            console.log("depth map pixel goes out of bonds");
            return;
        }
        this.depthMap[pixelIndex] = depth;
    }

    calcShadows() {

        for (let i = 0; i < this.depthMap.length - this.paintCanvas.width; i++) {

            if (this.depthMap[i] > this.depthMap[i + this.paintCanvas.width]) {

                this.shadowMap[i + this.paintCanvas.width] = 256;
            }
        }
    }

    drawShadows(ctx) {

        for (let i = 0; i < this.shadowMap.length; i++) {

            opacity = this.shadowMap[i];

            if (opacity == 0)
                continue;

            let scale = this.paintCanvas.scale;

            ctx.fillStyle = `rgba(0, 0, 0, ${opacity / 255})`;
            ctx.fillRect(scale * Math.floor(i / this.paintCanvas.width), ((i / this.paintCanvas.width) - Math.floor(i / this.paintCanvas.width)), scale, scale);
        }
    }
}