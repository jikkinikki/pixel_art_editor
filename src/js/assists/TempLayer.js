import { colorMethods } from "../init/on_page_load.js";
import { PixelOutline } from "./PixelOutline.js";

/**
 * A shared layer always drawn on top of the frame's real layers, used to
 * preview in-progress strokes without touching any layer's actual pixel data.
 */
export class TempLayer {

    /**
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    constructor(renderer) {

        this.outline = new PixelOutline(this);

        this.renderer = renderer;
        this.pixels = new Map();
    }

    /**
     * Replaces the previewed pixels, clearing out whatever was previously shown.
     * @param {{x: number, y: number, color: import('../core/Brush.js').BrushColor}[]} pixels
     */
    setPixels(pixels) {

        this.clear();

        this.outline.setPixels(pixels);
        this.outline.draw(true);

        for (const pixelData of pixels)
            this.pixels.set(`${pixelData.x},${pixelData.y}`, pixelData);

        this.draw();
    }

    clear() {

        const prevPixels = [...this.pixels.values()];
        this.pixels.clear();

        for (const pixelData of prevPixels)
            this.renderer.redrawPixel(pixelData.x, pixelData.y);

        this.outline.setPixels([]);
    }

    draw() {

        for (const pixelData of this.pixels.values())
            this._drawPixel(pixelData);
    }

    /**
     * @param {{x: number, y: number}} pos
     */
    redrawPixel(pos) {

        const pixelData = this.pixels.get(`${pos.x},${pos.y}`);

        if (pixelData)
            this._drawPixel(pixelData);
    }

    /**
     * @param {{x: number, y: number, color: import('../core/Brush.js').BrushColor}} pixelData
     */
    _drawPixel(pixelData) {

        const scale = this.renderer.scale;

        this.renderer.ctx.fillStyle = colorMethods.getColorString(pixelData.color);
        this.renderer.ctx.fillRect(pixelData.x * scale, pixelData.y * scale, scale, scale);
    }
}
