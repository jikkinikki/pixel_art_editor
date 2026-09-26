import { ToolPen } from "./ToolPen.js";
import { ToolFill } from "./ToolFill.js";
import { ToolColorPicker } from "./ToolColorPicker.js";
import { ToolSelect } from "./ToolSelect.js";
import { createElem } from "../utils/common_functions.js";
import { elementsHandler, brushWindow } from "../init/on_page_load.js";

const TOOL_ICONS = {

    pen: "draw",
    eraser: "ink_eraser",
    fill: "colors",
    picker: "colorize",
    shape: "shapes",
    select: "diagonal_line"
};

export class ToolBox {

    constructor() {

        this.toolsList = [

            "pen",
            "eraser",
            "fill",
            "picker",
            "shape",
            "select"
        ]

        this.currPen = new ToolPen("circle", 6, 0, this, "paint");
        // this.currPen = new ToolPen("rect", 2, 2, this, "paint");
        this.currEraser = new ToolPen("circle", 6, 0, this, "erase");
        this.currShapeMaker = new ToolPen("rect", 6, 0, this, "outline");

        this.tools = {

            pen: this.currPen,
            eraser: this.currEraser,
            fill: new ToolFill(this),
            picker: new ToolColorPicker(this),
            shape: this.currShapeMaker,
            select: new ToolSelect(this)
        };

        this.toolBtns = [];

        for (const tool of this.toolsList) {

            const elem = createElem("button", "", document.getElementById("tools"), "", []);
            elem.dataset.tool = tool;

            // select isn't fully working yet, so keep it visible but unusable
            if (tool === "select")
                elem.disabled = true;

            const icon = createElem("img", "", elem, "", ["tool-icon"]);
            icon.src = `src/icons/${TOOL_ICONS[tool]}_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg`;
            icon.alt = tool;

            createElem("span", tool, elem, "", []);

            this.toolBtns.push(elem);

            elem.addEventListener("click", () => {

                this.tool = tool;
            });
        }

        this.tool = "pen";
        this.primaryColor = `rgba(0, 0, 0, 1)`;
    }

    get tool() {

        return this._tool
    }

    set tool(toolVal) {

        if (!this.toolsList.includes(toolVal)) {

            console.log(toolVal + " tool does not exist");
            return;
        }

        this._tool = toolVal;
        for (const toolBtn of this.toolBtns) {

            if (toolBtn.dataset.tool == toolVal) {
                toolBtn.classList.add("selected-tool")
            }
            else
                toolBtn.classList.remove("selected-tool")
        }

        const toolDisp = document.getElementById("curr-tool-settings");

        toolDisp.innerHTML = "";

        let nrInput = elementsHandler.newNumberInputElem("", "", 1, 2000, "", []);
        let thicknessInput = elementsHandler.newNumberInputElem("", "", 1, 100, "", []);

        const createBrushDisplayBtn = pen => {

            const brushDisplayBtn = createElem("button", "brush", "", "", []);
            brushDisplayBtn.addEventListener("click", () => {

                brushWindow.toggle(pen);
            });

            return brushDisplayBtn;
        };

        const filledCheckboxLabel = createElem("label", "filled", "", "", []);
        const filledCheckbox = createElem("input", "", filledCheckboxLabel, "", []);
        filledCheckbox.type = "checkbox";

        const toolDisps = {

            pen: {

                elems: [
                    nrInput,
                    createBrushDisplayBtn(this.currPen)

                ],
                onStart: [
                    () => { nrInput.value = this.currPen.width; this.currPen.sizeInput = nrInput; },
                    () => { nrInput.addEventListener("change", () => { this.currPen.changeSize(nrInput.value, nrInput.value) }) }
                ]
            },
            eraser: {

                elems: [
                    nrInput,
                    createBrushDisplayBtn(this.currEraser)
                ],
                onStart: [
                    () => { nrInput.value = this.currEraser.width; this.currEraser.sizeInput = nrInput; },
                    () => { nrInput.addEventListener("change", () => { this.currEraser.changeSize(nrInput.value, nrInput.value) }) }
                ]
            },
            fill: {

                elems: [
                ],
                onStart: [
                ]
            },
            picker: {

                elems: [
                ],
                onStart: [
                ]
            },
            shape: {

                elems: [
                    thicknessInput,
                    filledCheckboxLabel,
                    createBrushDisplayBtn(this.currShapeMaker)
                ],
                onStart: [
                    () => { thicknessInput.value = this.currShapeMaker.thickness },
                    () => { thicknessInput.addEventListener("change", () => { this.currShapeMaker.thickness = Number(thicknessInput.value) }) },
                    () => { filledCheckbox.checked = this.currShapeMaker.filled },
                    () => { filledCheckbox.addEventListener("change", () => { this.currShapeMaker.filled = filledCheckbox.checked }) }
                ]
            },
            select: {

                elems: [
                ],
                onStart: [
                ]
            },
            template: {

                elems: [
                ],
                onStart: [
                ]
            }
        }

        const toolSetup = toolDisps[this._tool];

        for (const elem of toolSetup.elems) {
            toolDisp.appendChild(elem);
        }

        for (const onStartFunc of toolSetup.onStart) {
            onStartFunc();
        }
    }

    get currentTool() {

        return this.tools[this._tool];
    }

    checkIfTool(toolVal) {

        if (this.toolsList.includes(toolVal)) {

            if (this._tool == toolVal)
                return true;
        }
        else
            console.log(toolVal + " tool does not exist");

        return false
    }
}