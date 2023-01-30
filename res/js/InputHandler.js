class InputHandler {

    constructor(paintCanvas) {

        this.inputs = {};
        this.paintCanvas = paintCanvas;
        this.addInputsMap();
        this.mousePos;
    }

    updInput(name, isDown) {

        if (!this.inputExists(name))
            this.inputs[name] = {

                "isDown": false,
                "downPos": this.mousePos
            };

        if (isDown && !this.inputs[name].isDown) {

            this.inputs[name] = {

                "isDown": true,
                "downPos": this.mousePos
            };

            if (name in this.inputMap) {

                this.inputMap[name].down();
            }
        }

        else if (!isDown && this.inputs[name].isDown) {
            this.inputs[name].isDown = false;

            if (name in this.inputMap) {

                this.inputMap[name].down();
            }
        }
    }

    getInput(name, isDown) {

        if (this.InputExists(name))
            this.inputs[name] = isDown;
    }

    inputExists(key) {

        return key in this.inputs;
    }

    addInputsMap() {

        this.inputMap = {

            e: {

                down: () => { toolBox.tool = "eraser" },
                whileDown: () =>{ },
                up: () => { toolBox.tool = "pen" },
                move: () => { }

            },

            q: {

                down: () => {console.log("aa");let img = this.paintCanvas.canvas.toDataURL("image/png");document.write('<img src="'+img+'"/>');}
            }
        }
    }
}