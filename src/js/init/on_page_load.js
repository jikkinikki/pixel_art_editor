import { ColorMethods } from "../core/Color.js";
import { PixelMethods } from "../core/Pixel.js";
import { Renderer } from "../core/renderer.js";
import { ColorPallete } from "../assists/ColorPallete.js";
import { ElementsHandler } from "../utils/ElementsHandler.js";
import { ToolBox } from "../tools/ToolBox.js";
import { ColorManager } from "../ui/ColorManager.js";
import { ColorPalleteHandler } from "../ui/ColorPalleteHandler.js";
import { InputHandler } from "../input/InputHandler.js";
import { BrushWindow } from "../ui/BrushWindow.js";
import { FrameLayerControls } from "../ui/FrameLayerControls.js";
import { TopBar } from "../ui/TopBar.js";
import { paintCanvasDiv } from "../ui/WindowsGrid.js";
import "../input/listeners.js";

const mainCanvasesHolder = document.getElementById("main-canvases");
export const mainCanvases = [];
export let currCanvas = "null";

export const colorMethods = new ColorMethods();
export const pixelMethods = new PixelMethods();

export function newCanvas(width, height) {

    let startTime = Date.now();

    // Only one canvas is shown at a time, so take the previous one off the page.
    if (currCanvas && currCanvas != "null")
        currCanvas.canvas.remove();

    const renderer = new Renderer(width, height, paintCanvasDiv);
    mainCanvases.push(renderer);
    currCanvas = renderer;

    let endTime = Date.now();
    let deltaTime = endTime - startTime;

    // console.log("load time:", deltaTime / 1000);
}

// newCanvas(50, 50);

// newCanvas(1920, 1080);
// newCanvas(1520, 1080);
// newCanvas(500, 1080);
newCanvas(300, 300);

//PRE change
// 1220, 1080 6.5 sek
// 520, 580 1.3 sek

// POST change 1
// 1520, 1080 2.6 sek

export const elementsHandler = new ElementsHandler();
export const toolBox = new ToolBox("shape");
// const colorManager = new ColorManager(new Color(0, 0, 0, 1));
export const colorManager = new ColorManager(colorMethods.getNewColor(0, 0, 0, 255, true));
export const colorPalleteHandler = new ColorPalleteHandler();
export const inputHandler = new InputHandler(currCanvas);
export const brushWindow = new BrushWindow();
export const frameLayerControls = new FrameLayerControls();
export const topBar = new TopBar();

colorPalleteHandler.setCurrPallete(new ColorPallete());

// ------------------------------------------

document.getElementById("new-img-btn").addEventListener("click", () => {

    const width = parseInt(document.getElementById("width-inp").value) || 32;
    const height = parseInt(document.getElementById("height-inp").value) || 32;

    newCanvas(width, height);
    // InputHandler keeps its own renderer reference, so point it at the new canvas.
    inputHandler.renderer = currCanvas;
    document.getElementById("new-image-window").style.visibility = "hidden";
});

document.getElementById("new-img-cancel-btn").addEventListener("click", () => {

    document.getElementById("new-image-window").style.visibility = "hidden";
});

// Ask before a reload / tab close discards the current image.
window.addEventListener("beforeunload", (event) => {
    event.preventDefault();
    event.returnValue = "";
});

document.addEventListener("wheel", (event) => {
    if (event.ctrlKey) event.preventDefault();
}, { passive: false });

document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) &&
        ["+", "=", "-", "0"].includes(event.key)) {
        event.preventDefault();
    }
});