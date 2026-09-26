import { getMousePos } from "../utils/common_functions.js";
import { toolBox } from "../init/on_page_load.js";
import { Renderer } from "../core/renderer.js";

export class InputHandler {

    /**
     * @param {Renderer} renderer
     */
    constructor(renderer) {

        this.inputs = {};
        this.renderer = renderer;
        this._addInputsMap();
        this.mousePos = { x: 0, y: 0 };
    }

    updInput(name, isDown) {

        name = name.toLowerCase();
        // console.log("down upd", name, isDown);

        if (!this._inputExists(name))
            this.inputs[name] = {

                "isDown": false,
                "downPos": this.mousePos
            };

        if (isDown && !this.inputs[name].isDown) {

            this.inputs[name] = {

                "isDown": true,
                "downPos": this.mousePos
            };

            if (name in this.inputMap && "down" in this.inputMap[name])
                this.inputMap[name].down();

            if (name in this.inputMap && "moveOrDown" in this.inputMap[name])
                this.inputMap[name].moveOrDown();

        }

        else if (!isDown && this.inputs[name].isDown) {
            this.inputs[name].isDown = false;

            if (name in this.inputMap) {

                if ("up" in this.inputMap[name])
                    this.inputMap[name].up();
            }
        }
    }

    onMouseMove(e) {

        this.mousePos = getMousePos(this.renderer.canvas, e)

        for (const key in this.inputMap) {
            if (Object.hasOwnProperty.call(this.inputMap, key)) {
                const inputObj = this.inputMap[key];

                if ("move" in inputObj)
                    inputObj.move();

                if ("moveOrDown" in inputObj)
                    inputObj.moveOrDown();
            }
        }
    }

    _getIsDown(name) {

        if (this._inputExists(name))
            return this.inputs[name].isDown;
        // else
        //     console.log(name + " missing");

        return false;
    }

    _inputExists(key) {

        return key in this.inputs;
    }

    scroll(dir) {

        let anythingPressed = false;

        for (const key in this.inputs) {
            if (Object.hasOwnProperty.call(this.inputs, key)) {
                const obj = this.inputs[key];

                if (obj.isDown && key in this.inputMap && "scroll" in this.inputMap[key]) {

                    anythingPressed = true;
                    this.inputMap[key].scroll(dir);
                }
            }
        }

        if (!anythingPressed) {

            // let newScale = Math.sign(dir) < 0 ? 1 + Math.abs(this.renderer.scale * 1.3) : Math.abs(this.renderer.scale * (1 / 1.3)) - 1;
            // newScale = clamp(newScale, 1, 100);
            console.log(dir);
            // this.renderer._setScale(Math.round(newScale));
            this.renderer.smoothChangeScale(dir);
        }
    }

    _addInputsMap() {

        this.inputMap = {

            shift: {

                scroll: scrollDir => {

                    toolBox.currentTool.onScroll(scrollDir, this.mousePos, this.renderer);
                }
            },
            arrowright: {

                down: () => {

                    if (toolBox.checkIfTool("select"))
                        this.renderer.selection.moveSelection(1, 0);

                },
                up: () => { },
                move: () => { }

            },

            e: {

                down: () => { toolBox.tool = "eraser" },
                up: () => { },
                move: () => { }

            },
          
            b: {

                down: () => { toolBox.tool = "pen" },
                up: () => { },
                move: () => { }
            },

            qno: {

                down: () => { console.log("aa"); let img = this.renderer.canvas.toDataURL("image/png"); document.write('<img src="' + img + '"/>'); }
            },
          
            g: {
                down: () => {

                    // console.log("aa");
                    if (this._getIsDown("shift")) {

                        this.renderer.grid.setVisible(!this.renderer.grid._visible);
                    }
                }
            },
           
            z: {
                down: () => {

                    // if (this._getIsDown("shift")) {

                    // this.renderer.grid.setVisible(!this.renderer.grid._visible);
                    this.renderer.canvasHistory.undo();
                    // }
                }
            },

            mouse0: {

                down: () => {

                    toolBox.currentTool.onDown(this.mousePos, this.renderer);
                },
                up: () => {

                    toolBox.currentTool.onUp(this.mousePos, this.inputs.mouse0.downPos, this.renderer);
                },
                move: () => {

                    if (!this._getIsDown("mouse0"))
                        toolBox.currentTool.onHover(this.mousePos, this.renderer);
                },
                moveOrDown: () => {

                    if (this._getIsDown("mouse0")) {

                        toolBox.currentTool.onMoveOrDown(this.mousePos, this.inputs.mouse0.downPos, this.renderer);
                    }
                }
            },
            mouse1: {

                down: () => { },
                up: () => { },
                move: () => {

                    if (this._getIsDown("mouse1")) {

                        const deltaPos = { x: this.mousePos.x - this.inputs["mouse1"].downPos.x, y: this.mousePos.y - this.inputs["mouse1"].downPos.y }
                        const canvas = this.renderer.canvas;
                        canvas.style.left = parseInt(canvas.style.left) + deltaPos.x + "px";
                        canvas.style.top = parseInt(canvas.style.top) + deltaPos.y + "px";
                    }
                }
            }
        }
    }
}