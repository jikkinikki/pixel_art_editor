import { ToolBase } from "./ToolBase.js";
import { colorManager } from "../init/on_page_load.js";

export class ToolColorPicker extends ToolBase {

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {{x: number, y: number}} downPos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onMoveOrDown(mousePos, downPos, renderer) {

        const color = renderer.imageModifier.getColor(mousePos.x, mousePos.y);
        colorManager.changeColor(color);
    }
}
