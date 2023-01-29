const mainCanvasesHolder = document.getElementById("main-canvases");
const mainCanvases = [];

function newMainCanvas(width, height) {
    
    paintCanvas = new PaintCanvas(width, height, paintCanvasDiv);
    mainCanvases.push(paintCanvas);
}

newMainCanvas(32, 32);

const toolBox = new ToolBox("pen");
const colorManager = new ColorManager(new Color(0, 0, 0, 1));
const colorPalleteHandler = new ColorPalleteHandler();
colorPalleteHandler.setCurrPallete(new ColorPallete());


// ------------------------------------------