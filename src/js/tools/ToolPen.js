import Brush from "../core/Brush.js";
import { ToolBase } from "./ToolBase.js";
import { ToolBox } from "./ToolBox.js";
import { colorManager, colorMethods } from "../init/on_page_load.js";

export class ToolPen extends ToolBase {

    /**
     * @param {string} shape
     * @param {number} width
     * @param {number} height
     * @param {ToolBox} toolBox
     * @param {"paint" | "erase" | "outline"} [mode]
     */
    constructor(shape, width, height, toolBox, mode) {

        super(toolBox);

        this.brush = new Brush();
        this.brush.setShape(shape);

        this.width = width;
        this.height = height || width;
        this.brush.setSize(this.width, this.height);

        this.mode = mode || "paint";

        /** @type {HTMLInputElement | null} the tool settings' size input, if currently shown for this tool */
        this.sizeInput = null;

        // "outline" mode only: border thickness, and whether to draw the shape filled instead of as an outline
        this.thickness = 3;
        this.filled = false;
    }

    /**
     * @param {number} newWidth
     * @param {number} newHeight
     */
    changeSize(newWidth, newHeight) {

        this.width = newWidth;
        this.height = newHeight;
        this.brush.setSize(newWidth, newHeight);

        if (this.sizeInput)
            this.sizeInput.value = newWidth;
    }

    _getColor() {

        return this.mode == "erase" ? colorMethods.getEmptyColor() : colorManager._currColor;
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    _getPixels(mousePos, renderer) {

        const pixelWorldPos = renderer.mouseToPixelPos(mousePos);

        if (pixelWorldPos == null)
            return null;

        const xStart = pixelWorldPos.x - Math.floor(this.width / 2);
        const yStart = pixelWorldPos.y - Math.floor(this.height / 2);

        return this.brush.getPixels(xStart, yStart);
    }

    /**
     * downPos is where the drag started, mousePos is where it currently is.
     * The shape spans from one to the other, so it's centered on their midpoint.
     * Both are snapped to whole grid cells before any math touches them, so
     * moving the mouse without leaving the current pixel cell can't nudge the
     * shape - and the span is computed as min/max rather than
     * center-minus-half-width, since that round trip is prone to
     * floating-point cancellation right at the point where the drag crosses
     * back over the start position.
     * @param {{x: number, y: number}} downPos
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    _getShapePixels(downPos, mousePos, renderer) {

        const startGrid = { x: Math.floor(downPos.x / renderer.scale), y: Math.floor(downPos.y / renderer.scale) };
        const toGrid = { x: Math.floor(mousePos.x / renderer.scale), y: Math.floor(mousePos.y / renderer.scale) };

        this.changeSize(Math.abs(toGrid.x - startGrid.x), Math.abs(toGrid.y - startGrid.y));

        const xStart = Math.min(startGrid.x, toGrid.x);
        const yStart = Math.min(startGrid.y, toGrid.y);

        return this.filled ?
            this.brush.getPixels(xStart, yStart) :
            this.brush.getOutlinePixels(xStart, yStart, this.thickness);
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onHover(mousePos, renderer) {

        if (this.mode == "outline") {

            super.onHover(mousePos, renderer);
            return;
        }

        const pixels = this._getPixels(mousePos, renderer);

        if (pixels != null)
            renderer.imageModifier.modifyPixelsInCurrLayer(pixels, this._getColor(), true);
        else
            renderer.imageModifier.tempLayer.clear();
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {{x: number, y: number}} downPos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onMoveOrDown(mousePos, downPos, renderer) {

        if (this.mode == "outline") {

            if (!downPos)
                return;

            const pixels = this._getShapePixels(downPos, mousePos, renderer);
            renderer.imageModifier.modifyPixelsInCurrLayer(pixels, this._getColor(), true);
            return;
        }

        const pixels = this._getPixels(mousePos, renderer);

        if (pixels != null) {

            renderer.imageModifier.modifyPixelsInCurrLayer(pixels, this._getColor());
        }
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {{x: number, y: number}} downPos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onUp(mousePos, downPos, renderer) {

        if (this.mode == "outline") {

            const pixels = this._getShapePixels(downPos, mousePos, renderer);
            renderer.imageModifier.modifyPixelsInCurrLayer(pixels, this._getColor(), false);
        }

        super.onUp(mousePos, downPos, renderer);
    }

    /**
     * @param {number} dir
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onScroll(dir, mousePos, renderer) {

        if (this.mode != "paint")
            return;

        const lim = 2;
        this.changeSize(Math.max(lim, this.width + dir), Math.max(lim, this.height + dir));

        this.onHover(mousePos, renderer);
    }
}
