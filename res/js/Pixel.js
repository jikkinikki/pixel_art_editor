class Pixel {

    constructor(x, y, paintCanvas) {

        this.x = x;
        this.y = y;
        this.paintCanvas = paintCanvas;
        this._color = new Color(0, 0, 0, 0).setToNoColor();

        // this.drawPixel();
    }

    changeColor(newColor) {

        this._color = newColor;
        // this.paintCanvas.revalidatePixel(this.x, this.y);
        // this.drawPixel();
        // console.log(this._color);
    }

    drawPixel() {

        const scale = this.paintCanvas.scale;

        if (!this._color.isColor){

            // this.paintCanvas.ctx.clearRect(this.x * scale, this.y * scale, scale, scale)
            return;
        }

        this.paintCanvas.ctx.fillStyle = this._color.rgbaColor;
        this.paintCanvas.ctx.fillRect(this.x * scale, this.y * scale, scale, scale);
    }

}