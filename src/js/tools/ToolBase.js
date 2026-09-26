export class ToolBase {

    /**
     * @param {import('./ToolBox.js').ToolBox} toolBox
     */
    constructor(toolBox) {

        this.toolBox = toolBox;
        this.selectedElement = null;
    }

    /**
     * Marks the given element as the tool's selected UI option, swapping the
     * highlight class off whichever element was selected before.
     * @param {HTMLElement} element
     * @param {string} [selectedClass]
     */
    selectElement(element, selectedClass) {

        selectedClass = selectedClass || "selected";

        if (this.selectedElement)
            this.selectedElement.classList.remove(selectedClass);

        this.selectedElement = element;

        if (this.selectedElement)
            this.selectedElement.classList.add(selectedClass);
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onHover(mousePos, renderer) {

        renderer.imageModifier.tempLayer.clear();
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onDown(mousePos, renderer) { }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {{x: number, y: number}} downPos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onUp(mousePos, downPos, renderer) {

        renderer.canvasHistory.createUndo();
    }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onMove(mousePos, renderer) { }

    /**
     * @param {{x: number, y: number}} mousePos
     * @param {{x: number, y: number}} downPos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onMoveOrDown(mousePos, downPos, renderer) { }

    /**
     * @param {number} dir
     * @param {{x: number, y: number}} mousePos
     * @param {import('../core/renderer.js').Renderer} renderer
     */
    onScroll(dir, mousePos, renderer) { }
}
