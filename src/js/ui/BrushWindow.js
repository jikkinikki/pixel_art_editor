import Brush from "../core/Brush.js";
import { createElem } from "../utils/common_functions.js";

/**
 * A generated popup menu that lets the user pick a brush's shape from
 * whichever shapes Brush supports.
 */
export class BrushWindow {

    constructor() {

        this.pen = null;
        this.windowDiv = createElem("div", "", document.body, "brush-display", []);
        this.windowDiv.style.visibility = "hidden";

        this._createWindow();
    }

    /**
     * @param {import('../tools/ToolPen.js').ToolPen} pen
     */
    open(pen) {

        this.pen = pen;
        this.windowDiv.style.visibility = "visible";
        this._highlightCurrShape();
    }

    close() {

        this.windowDiv.style.visibility = "hidden";
    }

    /**
     * @param {import('../tools/ToolPen.js').ToolPen} pen
     */
    toggle(pen) {

        if (this.pen == pen && this.windowDiv.style.visibility == "visible")
            this.close();
        else
            this.open(pen);
    }

    _createWindow() {

        this.shapeBtns = {};

        const shapeNames = new Brush().getShapeNames();

        for (const shapeName of shapeNames) {

            const shapeBtn = createElem("button", shapeName, this.windowDiv, "", []);

            shapeBtn.addEventListener("click", () => {

                if (!this.pen)
                    return;

                this.pen.brush.setShape(shapeName);
                this.pen.selectElement(shapeBtn, "selected-shape");
            });

            this.shapeBtns[shapeName] = shapeBtn;
        }
    }

    _highlightCurrShape() {

        const shapeBtn = this.shapeBtns[this.pen.brush.getShape()];

        if (shapeBtn)
            this.pen.selectElement(shapeBtn, "selected-shape");
    }
}
