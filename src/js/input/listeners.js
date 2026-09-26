import { inputHandler } from "../init/on_page_load.js";

document.addEventListener("wheel", e => {

    // e.preventDefault();

    inputHandler.scroll(e.deltaY / 100);
});

document.addEventListener("mousedown", e => {

    // console.log("mouse number", e.button);
    inputHandler.updInput("mouse" + e.button, true);
    // currCanvas.onEvent(e);
});

document.addEventListener("mouseup", e => {

    inputHandler.updInput("mouse" + e.button, false);
});

document.addEventListener("mousemove", e => {

    // currCanvas.onEvent(e);
    // currCanvas.lastMouseMoveData = e;
    inputHandler.onMouseMove(e);
})

document.addEventListener("keydown", e => {

    inputHandler.updInput(e.key, true)
});

document.addEventListener("keyup", e => {

    inputHandler.updInput(e.key, false)
});