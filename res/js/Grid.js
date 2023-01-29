class Grid {

    constructor(paintCanvas) {

        this.xStart = 0;
        this.yStart = 0;
        this.xScale = 4;
        this.yScale = 4;
        this.visible = false;
        this.paintCanvas = paintCanvas;
        this.ctx = paintCanvas.ctx;
        this.lineThickness = 1;
        this.fillStyle = "lightblue";
    }

    drawGrid() {

        if(!this.visible)
            return

        const canvas = this.paintCanvas.canvas;

        this.ctx.fillStyle = this.fillStyle;

        for (let x = 0; x < canvas.width / this.xScale / this.paintCanvas.scale; x++) {

            for (let y = 0; y < canvas.height / this.yScale / this.paintCanvas.scale; y++) {

                this.ctx.fillRect(x * this.xScale * this.paintCanvas.scale - Math.floor(this.lineThickness/2), 0, this.lineThickness, canvas.height);
                this.ctx.fillRect(0, y * this.yScale * this.paintCanvas.scale - Math.floor(this.lineThickness/2), canvas.width, this.lineThickness);
            }
        }
    }
}