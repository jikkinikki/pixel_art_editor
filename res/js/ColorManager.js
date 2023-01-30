class ColorManager {

    constructor(currColor) {

        this.currColor = currColor;
        this.markingPos = { x: 0, y: 0 };

        this.colorPickerSlider = document.getElementById("color-picker-offset");
        const canvas = document.getElementById('colors-picker');

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.mouseDown = false;

        const thisCanvas = this.canvas;
        const thisCtx = this.ctx;

        const onMove = () => {

            if (!colorManager.mouseDown)
                return;

            const mousePos = getMousePos(thisCanvas, event);

            var colorData = thisCtx.getImageData(mousePos.x, mousePos.y, 1, 1).data;
            const color = new Color(colorData[0], colorData[1], colorData[2], colorData[3])
            colorManager.currColor = color;
            colorManager.markingPos = mousePos;

            colorManager.updateColorCanvas();
            console.log(color.rgbaColor);
        }

        this.canvas.addEventListener("mousedown", () => {

            colorManager.mouseDown = true;
            onMove();
        });

        this.canvas.addEventListener("mouseup", () => {

            colorManager.mouseDown = false;
        });

        this.canvas.addEventListener('mousemove', function (event) {
            // var x = event.clientX - this.canvas.offsetLeft;
            // var y = event.clientY - this.canvas.offsetTop;
            onMove();
        });

        this.updateColorCanvas();

        this.colorPickerSlider.addEventListener("input", () => {

            this.updateColorCanvas();
        })
    }

    updateColorCanvas() {
        // var gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, 0);
        // gradient.addColorStop(0, 'rgb(0, 0, 0)');
        // gradient.addColorStop(1, 'rgb(255, 255, 255)');

        // this.ctx.fillStyle = gradient;
        // this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        let amp = 1;

        const sliderVal = this.colorPickerSlider.value
        // let yScale = this.canvas.height/(255 * amp);
        let yScale = Math.floor(this.canvas.height/(255 * amp));

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);



        for (let y = 0; y < 255*amp; y++) {

            let gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, 0);

            // let i1 = Math.max(255 / 2 - sliderVal, 0);
            let i1 = 255 - y;
            let i2 = 255 - y;
            let i3 = sliderVal;

            // gradient.addColorStop(0, `rgb(${i3}, ${i1}, ${i2})`);
            // gradient.addColorStop(0.5, `rgb(${i2}, ${i3}, ${i1})`);
            // gradient.addColorStop(1, `rgb(${i1}, ${i2}, ${i3})`);

            gradient.addColorStop(0, `rgb(${i1}, ${i2}, ${i3})`);
            gradient.addColorStop(0.5, `rgb(${i2}, ${i3}, ${i1})`);
            gradient.addColorStop(1, `rgb(${i3}, ${i1}, ${i2})`);

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, y * yScale, this.canvas.width, yScale);

        }

        this.ctx.beginPath();
        this.ctx.arc(this.markingPos.x, this.markingPos.y, 5, 0, Math.PI * 2);
        this.ctx.stroke();


    }
}