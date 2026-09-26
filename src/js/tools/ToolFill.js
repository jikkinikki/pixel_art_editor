import { ToolBase } from "./ToolBase.js";

export class ToolFill extends ToolBase {

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {{x: number, y: number}} downPos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onMoveOrDown(mousePos, downPos, renderer) {

        renderer.imageModifier.fillLayer(mousePos);
    }
}
