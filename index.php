<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>pixel art maker</title>
    <link rel="stylesheet" href="res/css/index.css">

    <style>
        body {

            height: 91vh;
        }

        main {
            height: 100%;
        }

        main>div {
            height: 100%;
        }

        .window {

            /* background-color: gray; */
            vertical-align: top;
        }

        body {
            overflow: hidden;
        }

        main {

            width: 100%;
        }

        #tools {

            /* margin-left: 50%; */
            /* transform: translateX(-50%); */
        }

        #layers-and-frames {

            height: 100px;
            width: 500px;
            /* border: 1px solid black; */
        }

        #layers-and-frames>div {

            height: 20px;
            width: 100%;
            border: 1px solid wheat;
            color: wheat;
        }

        #layers-and-frames>div>div:first-of-type {

            width: 90px;
            padding-left: 3px;
        }

        #layers-and-frames>div>div {

            height: 100%;
            aspect-ratio: 1/1;
            /* border: 1px solid black; */
            display: inline-block;
            vertical-align: top;
        }

        #layers-and-frames>div>div+div {

            text-align: center;
        }

        /* 
        .center {

            margin-left: 50%;
            transform: translateX(-50%);
        } */

        .curr-frame-mark {

            background-color: #e07a5f;
        }
    </style>

</head>

<body>

    <main>
    </main>

</body>

<script>
    window.addEventListener("contextmenu", e => e.preventDefault());
</script>

<script src="res/js/common_functions.js"></script>

<script src="res/js/ColorPallete.js"></script>
<script src="res/js/ColorPalleteHandler.js"></script>
<script src="res/js/WindowsGrid.js"></script>
<script src="res/js/InputHandler.js"></script>
<script src="res/js/CanvasHistory.js"></script>
<script src="res/js/Pen.js"></script>
<script src="res/js/Grid.js"></script>
<script src="res/js/Color.js"></script>
<script src="res/js/PaintCanvas.js"></script>
<script src="res/js/Frame.js"></script>
<script src="res/js/Layer.js"></script>
<script src="res/js/Pixel.js"></script>
<script src="res/js/ToolBox.js"></script>
<script src="res/js/Selection.js"></script>
<script src="res/js/ColorManager.js"></script>

<script src="res/js/setupCtx.js"></script>

<script src="res/js/create_main_canvas.js"></script>

</html>