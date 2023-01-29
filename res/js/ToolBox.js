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

        if (this.toolsList.includes(toolVal)) {

            this._tool = toolVal;
            for (const toolBtn of this.toolBtns) {

                if (toolBtn.innerHTML.includes(toolVal)) {
                    toolBtn.classList.add("selected-tool")
                }
                else
                    toolBtn.classList.remove("selected-tool")
            }
        }
        else
            console.log(toolVal + " tool does not exist");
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