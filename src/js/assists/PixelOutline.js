/**
 * Computes and draws the border lines that surround a set of pixels
 * (e.g. a selection or a shape preview).
 */
export class PixelOutline {

    /**
     * @param {import('./TempLayer.js').TempLayer} tempLayer
     */
    constructor(tempLayer) {

        this.tempLayer = tempLayer;
        this.pixels = [];
        this.outlinePixels = [];
    }

    /**
     * @param {{x: number, y: number}[]} pixels
     */
    setPixels(pixels) {

        this._clearDrawnOutline();

        this.pixels = pixels;
        this.outlinePixels = this._calculateOutlines(pixels);
    }

    _clearDrawnOutline() {

        const renderer = this.tempLayer.renderer;

        for (const outlinePixel of this.outlinePixels)

            for (let x = -1; x < 2; x++)
                for (let y = -1; y < 2; y++)
                    renderer.redrawPixel(outlinePixel.x + x , outlinePixel.y + y);
    }

    /**
     * @param {{x: number, y: number}[]} pixels
     */
    _calculateOutlines(pixels) {

        const positionSet = new Set(pixels.map(pixel => `${pixel.x},${pixel.y}`));
        const outlinePixels = [];

        for (const pixel of pixels) {

            const sides = [];

            if (!positionSet.has(`${pixel.x + 1},${pixel.y}`))
                sides.push("right");

            if (!positionSet.has(`${pixel.x - 1},${pixel.y}`))
                sides.push("left");

            if (!positionSet.has(`${pixel.x},${pixel.y - 1}`))
                sides.push("top");

            if (!positionSet.has(`${pixel.x},${pixel.y + 1}`))
                sides.push("bottom");

            if (sides.length > 0)
                outlinePixels.push({ x: pixel.x, y: pixel.y, sides });
        }

        return outlinePixels;
    }

    draw() {

        const renderer = this.tempLayer.renderer;

        const ctx = renderer.ctx;
        const scale = renderer.scale;

        ctx.beginPath();

        for (const outlinePixel of this.outlinePixels)
            this._strokeSides(ctx, outlinePixel, scale);

        ctx.stroke();
    }

    /**
     * @param {CanvasRenderingContext2D} ctx
     * @param {{x: number, y: number, sides: string[]}} outlinePixel
     * @param {number} scale
     */
    _strokeSides(ctx, outlinePixel, scale) {

        const x = outlinePixel.x * scale;
        const y = outlinePixel.y * scale;

        for (const side of outlinePixel.sides) {

            switch (side) {

                case "top":
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + scale, y);
                    break;

                case "left":
                    ctx.moveTo(x, y);
                    ctx.lineTo(x, y + scale);
                    break;

                case "bottom":
                    ctx.moveTo(x, y + scale);
                    ctx.lineTo(x + scale, y + scale);
                    break;

                case "right":
                    ctx.moveTo(x + scale, y);
                    ctx.lineTo(x + scale, y + scale);
                    break;
            }
        }
    }
}
