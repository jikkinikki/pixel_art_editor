class ToolBox {

    constructor(currTool) {

        this.toolsList = [

            "pen",
            "eraser",
            "fill",
            "color_picker"
        ]

        this.toolBtns = [];

        for (const tool of this.toolsList) {

            const elem = createElem("button", tool, document.getElementById("tools"), "", []);
            this.toolBtns.push(elem);

            elem.addEventListener("click", () => {

                this.tool = tool;
            });
        }

        this.tool = currTool;
        this.primaryColor = `rgba(0, 0, 0, 1)`;
    }

    set tool(toolVal) {

        if (!this.toolsList.includes(toolVal)) {

            console.log(toolVal + " tool does not exist");
            return;
        }

        this._tool = toolVal;
        for (const toolBtn of this.toolBtns) {

            if (toolBtn.innerHTML.includes(toolVal)) {
                toolBtn.classList.add("selected-tool")
            }
            else
                toolBtn.classList.remove("selected-tool")
        }

        const toolDisp = document.getElementById("curr-tool-settings");

        toolDisp.innerHTML = "";

        let nrInput = createElem("input", "", "", "", []);
        nrInput.type = "number";
        nrInput.min = 1;
        nrInput.max = 500;
        // let nrInputFunc = () => { };

        const toolDisps = {

            pen: {

                elems: [
                    nrInput,
                ],
                onStart: [
                    () => { nrInput.value = paintCanvas.pen.width },
                    () => { nrInput.addEventListener("change", () => {paintCanvas.pen.changeSize(nrInput.value, nrInput.value)}) }
                ]


            },
            eraser: {

                elems: [
                    nrInput,
                ],
                onStart: [
                    () => { nrInput.value = paintCanvas.eraser.width },
                    () => { nrInput.addEventListener("change", () => {paintCanvas.eraser.changeSize(nrInput.value, nrInput.value)}) }
                ]
            },
            fill: {

                elems: [
                ],
                onStart: [
                ]
            },
            color_picker: {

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

        // if (this.checkIfTool("pen")) {

        //     nrInput.value = paintCanvas.pen.width;
        //     nrInputFunc = () => {

        //         paintCanvas.pen.changeSize(nrInput.value, nrInput.value);
        //     }
        // }

        // else if (this.checkIfTool("eraser")) {

        //     nrInput.value = paintCanvas.eraser.width;
        //     nrInputFunc = () => {

        //         paintCanvas.eraser.changeSize(nrInput.value, nrInput.value);
        //     }
        // }

        // nrInput.addEventListener("change", nrInputFunc)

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