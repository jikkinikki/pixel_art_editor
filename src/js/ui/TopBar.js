import { createElem } from "../utils/common_functions.js";
import { currCanvas } from "../init/on_page_load.js";

/**
 * The menu bar pinned to the very top of the page, holding page-level
 * actions (new image, download, resize) rather than drawing tools.
 */
export class TopBar {

    constructor() {

        this.bar = createElem("div", "", document.body, "top-bar", ["top-bar"]);
        document.body.insertBefore(this.bar, document.body.firstChild);

        this._addButton("New", () => this._openNewImageWindow());
        this._addButton("Download", () => this._downloadImage());
        this._addButton("Set Size", () => this._openResizeWindow());

        this._buildResizeWindow();
    }

    _addButton(label, onClick) {

        const btn = createElem("button", label, this.bar, "", []);
        btn.addEventListener("click", onClick);
        return btn;
    }

    _openNewImageWindow() {

        document.getElementById("new-image-window").style.visibility = "visible";
    }

    _downloadImage() {

        const renderer = currCanvas;

        if (!renderer || renderer == "null")
            return;

        const exportCanvas = createElem("canvas", "", "", "", []);
        exportCanvas.width = renderer.width;
        exportCanvas.height = renderer.height;

        const exportCtx = exportCanvas.getContext("2d");
        exportCtx.imageSmoothingEnabled = false;
        exportCtx.drawImage(renderer.canvas, 0, 0, exportCanvas.width, exportCanvas.height);

        const link = createElem("a", "", "", "", []);
        link.href = exportCanvas.toDataURL("image/png");
        link.download = "pixel-art.png";
        link.click();
    }

    _buildResizeWindow() {

        const overlay = createElem("div", "", document.body, "resize-window", ["modal-window"]);

        createElem("h2", "Set Size", overlay, "", []);

        createElem("label", "width", overlay, "resize-width-label", []);
        const widthInp = createElem("input", "", overlay, "resize-width-inp", []);
        widthInp.type = "number";
        widthInp.min = 1;

        createElem("br", "", overlay, "", []);
        createElem("br", "", overlay, "", []);

        createElem("label", "height", overlay, "resize-height-label", []);
        const heightInp = createElem("input", "", overlay, "resize-height-inp", []);
        heightInp.type = "number";
        heightInp.min = 1;

        const resizeBtn = createElem("button", "Resize", overlay, "", []);
        const cancelBtn = createElem("button", "Cancel", overlay, "", []);

        resizeBtn.addEventListener("click", () => {

            const renderer = currCanvas;

            if (!renderer || renderer == "null")
                return;

            const newWidth = parseInt(widthInp.value);
            const newHeight = parseInt(heightInp.value);

            if (!newWidth || !newHeight)
                return;

            renderer.resizeCanvas(newWidth, newHeight);
            overlay.style.visibility = "hidden";
        });

        cancelBtn.addEventListener("click", () => {

            overlay.style.visibility = "hidden";
        });

        this._resizeWindow = overlay;
        this._resizeWidthInp = widthInp;
        this._resizeHeightInp = heightInp;
    }

    _openResizeWindow() {

        const renderer = currCanvas;

        if (renderer && renderer != "null") {

            this._resizeWidthInp.value = renderer.width;
            this._resizeHeightInp.value = renderer.height;
        }

        this._resizeWindow.style.visibility = "visible";
    }
}
