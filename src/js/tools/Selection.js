import { Renderer } from "../core/renderer.js";

export class Selection {

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer) {

        this.renderer = renderer;
        this.currSelection = [];
        this.currCalculatedSelection = {};

        //[{x, y, pixel}]
        // this.possibleSides = ["top", "left", "bottom", "right"];
    }

    moveSelection(deltaX, deltaY) {

        for (const pixelDict of this.currSelection) {

            pixelDict.x += deltaX;
            pixelDict.y += deltaY;
        }

        this.calculateSelection();
        this.renderer.revalidateCanvas();
    }

    growSelection() {


    }

    shrinkSelection() {


    }

    removeFromSelection() {


    }

    redrawPixel(ctx, pixelSize, pixelPos) {

        if (Object.hasOwnProperty.call(this.currCalculatedSelection, `${pixelPos.x}, ${pixelPos.y}`)) {

            const pixelData = this.currCalculatedSelection[`${pixelPos.x}, ${pixelPos.y}`];
            // console.log(pixelData);
            ctx.beginPath();
            this._outlineSides(ctx, pixelData.outlines, { x: pixelData.x, y: pixelData.y }, pixelSize);
            ctx.stroke();
        }
    }

    displaySelection(ctx, pixelSize) {

        ctx.beginPath();

        for (const key in this.currCalculatedSelection) {
            const pixelData = this.currCalculatedSelection[key];

            this._outlineSides(ctx, pixelData.outlines, { x: pixelData.x, y: pixelData.y }, pixelSize);
        }

        ctx.stroke();
    }

    calculateSelection() {

        this.currCalculatedSelection = {};
        const mappedSelection = [];

        for (const pixel of this.currSelection) {

            let key = `${pixel.x}, ${pixel.y}`;
            mappedSelection.push(key);
        }

        for (const pixel of this.currSelection) {

            const outlines = [];

            if (!mappedSelection.includes(`${pixel.x + 1}, ${pixel.y}`)) {
                outlines.push("right");
            }

            if (!mappedSelection.includes(`${pixel.x - 1}, ${pixel.y}`)) {
                outlines.push("left");
            }

            if (!mappedSelection.includes(`${pixel.x}, ${pixel.y - 1}`)) {
                outlines.push("top");
            }

            if (!mappedSelection.includes(`${pixel.x}, ${pixel.y + 1}`)) {
                outlines.push("bottom");
            }

            if (outlines.length > 0)
                this.currCalculatedSelection[`${pixel.x}, ${pixel.y}`] = { outlines: outlines, x: pixel.x, y: pixel.y };
        }
    }

    _outlineSides(ctx, sides, pixel, pixelSize) {

        for (const side of sides) {

            switch (side) {
                case "top":
                    ctx.moveTo(pixel.x * pixelSize, pixel.y * pixelSize);
                    ctx.lineTo(pixel.x * pixelSize + pixelSize, pixel.y * pixelSize);
                    break;

                case "left":
                    ctx.moveTo(pixel.x * pixelSize, pixel.y * pixelSize);
                    ctx.lineTo(pixel.x * pixelSize, pixel.y * pixelSize + pixelSize);
                    break;

                case "bottom":

                    ctx.moveTo(pixel.x * pixelSize, pixel.y * pixelSize + pixelSize);
                    ctx.lineTo(pixel.x * pixelSize + pixelSize, pixel.y * pixelSize + pixelSize);
                    break;

                case "right":

                    ctx.moveTo(pixel.x * pixelSize + pixelSize, pixel.y * pixelSize);
                    ctx.lineTo(pixel.x * pixelSize + pixelSize, pixel.y * pixelSize + pixelSize);
                    break;

                default:
                    console.log("side does not exist", side);
                    break;
            }
        }
    }
}