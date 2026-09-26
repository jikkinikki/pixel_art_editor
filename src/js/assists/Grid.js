import { Renderer } from "../core/renderer.js";

export class Grid {

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer) {

        this.xStart = 0;
        this.yStart = 0;
        this.xScale = 4;
        this.yScale = 4;
        this._visible = false;
        this.renderer = renderer;
        this.ctx = renderer.ctx;
        this.lineThickness = 1;
        this.fillStyle = "lightblue";
    }

    setVisible(isVisible){

        this._visible = isVisible;
        this.renderer.revalidateCanvas();
    }

    drawGrid() {

        if(!this._visible)
            return

        const canvas = this.renderer.canvas;

        this.ctx.fillStyle = this.fillStyle;

        for (let x = 0; x < canvas.width / this.xScale / this.renderer.scale; x++) {

            for (let y = 0; y < canvas.height / this.yScale / this.renderer.scale; y++) {

                this.ctx.fillRect(x * this.xScale * this.renderer.scale - Math.floor(this.lineThickness/2), 0, this.lineThickness, canvas.height);
                this.ctx.fillRect(0, y * this.yScale * this.renderer.scale - Math.floor(this.lineThickness/2), canvas.width, this.lineThickness);
            }
        }
    }
}