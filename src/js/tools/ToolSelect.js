import { ToolBase } from "./ToolBase.js";

export class ToolSelect extends ToolBase {

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onDown(mousePos, renderer) {

        renderer.imageModifier.selectArea(mousePos, renderer.imageModifier.getActiveLayer());
    }
}
