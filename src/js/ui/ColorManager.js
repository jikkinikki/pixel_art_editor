import { getMousePos, clamp } from "../utils/common_functions.js";
import { colorMethods, colorManager } from "../init/on_page_load.js";

export class ColorManager {

    constructor(currColor) {

        this.changeColor(currColor);
        this.markingPos = { x: 0, y: 0 };

        this.colorPickerSlider = document.getElementById("color-picker-offset");
        this.opacitySlider = document.getElementById("color-opacity-offset");
        const canvas = document.getElementById('colors-picker');

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.mouseDown = false;

        // Offscreen canvas holding only the SV gradient, with no marker ever
        // drawn on it, so a pick can never accidentally sample the marker's
        // own pixels instead of the gradient underneath it.
        this._gradientCanvas = document.createElement("canvas");
        this._gradientCanvas.width = canvas.width;
        this._gradientCanvas.height = canvas.height;
        this._gradientCtx = this._gradientCanvas.getContext('2d', { willReadFrequently: true });

        const thisCanvas = this.canvas;

        const onMove = () => {

            if (!colorManager.mouseDown)
                return;

            const mousePos = getMousePos(thisCanvas, event);

            mousePos.x = clamp(mousePos.x, 0, thisCanvas.width - 1);
            mousePos.y = clamp(mousePos.y, 0, thisCanvas.height - 1);

            colorManager._pickColorAt(mousePos);
        }

        this.canvas.addEventListener("mousedown", () => {

            colorManager.mouseDown = true;
            onMove();
        });

        this.canvas.addEventListener("mouseup", () => {

            colorManager.mouseDown = false;
        });

        this.canvas.addEventListener('mousemove', function (event) {
            onMove();
        });

        this._paintGradient();
        this._render();

        this.opacitySlider.value = this._currColor.a[0];
        this._updateOpacitySliderBackground();

        this.colorPickerSlider.addEventListener("input", () => {

            this._paintGradient();
            this._pickColorAt(this.markingPos);
        })

        this.opacitySlider.addEventListener("input", () => {

            this._currColor.a[0] = Number(this.opacitySlider.value);
            this.changeColor(this._currColor);
            this._updateOpacitySliderBackground();
        })
    }

    changeColor(newColor){

        this._currColor = newColor;
        document.getElementById("curr-color-disp").style.background = colorMethods.getColorString(newColor);
    }

    /**
     * Samples the clean (marker-free) gradient canvas at pos and makes that
     * the current color, keeping whatever opacity is currently set (the
     * square is always fully opaque, so sampling its alpha would otherwise
     * reset opacity on every pick), then repaints the visible canvas with
     * the marker moved to the new position.
     */
    _pickColorAt(pos) {

        const colorData = this._gradientCtx.getImageData(pos.x, pos.y, 1, 1).data;
        const alpha = this._currColor ? this._currColor.a[0] : 255;
        const color = colorMethods.getNewColor(colorData[0], colorData[1], colorData[2], alpha, true);

        this.markingPos = pos;
        this.changeColor(color);
        this._render();
        this._updateOpacitySliderBackground();
    }

    /**
     * Paints the opacity slider's track as a gradient from transparent to
     * the current color over a checkerboard, so the transparency is visible.
     */
    _updateOpacitySliderBackground() {

        const [r, g, b] = this._currColor.rgb;

        this.opacitySlider.style.background =
            `linear-gradient(to right, rgba(${r}, ${g}, ${b}, 0), rgb(${r}, ${g}, ${b})), ` +
            `repeating-conic-gradient(#bbbbbb 0% 25%, #eeeeee 0% 50%) 0px 0px / 10px 10px`;
    }

    /**
     * Paints the saturation/value square for the currently selected hue onto
     * the offscreen gradient canvas.
     */
    _paintGradient() {

        const ctx = this._gradientCtx;
        const width = this._gradientCanvas.width;
        const height = this._gradientCanvas.height;
        const hue = Number(this.colorPickerSlider.value);
        const pureHue = this._hsvToRgb(hue, 1, 1);

        ctx.clearRect(0, 0, width, height);

        // base: the fully-saturated, full-value hue color
        ctx.fillStyle = `rgb(${pureHue.r}, ${pureHue.g}, ${pureHue.b})`;
        ctx.fillRect(0, 0, width, height);

        // left->right: white fading out (low saturation -> full saturation)
        const saturationGradient = ctx.createLinearGradient(0, 0, width, 0);
        saturationGradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        saturationGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = saturationGradient;
        ctx.fillRect(0, 0, width, height);

        // top->bottom: transparent fading to black (full value -> low value)
        const valueGradient = ctx.createLinearGradient(0, 0, 0, height);
        valueGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
        valueGradient.addColorStop(1, "rgba(0, 0, 0, 1)");
        ctx.fillStyle = valueGradient;
        ctx.fillRect(0, 0, width, height);
    }

    /**
     * Redraws the visible canvas from the clean gradient, then the marker on top.
     */
    _render() {

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.drawImage(this._gradientCanvas, 0, 0);
        this._drawMarker();
    }

    _drawMarker() {

        this.ctx.beginPath();
        this.ctx.strokeStyle = "white";
        this.ctx.lineWidth = 2;
        this.ctx.arc(this.markingPos.x, this.markingPos.y, 5, 0, Math.PI * 2);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 1;
        this.ctx.arc(this.markingPos.x, this.markingPos.y, 5, 0, Math.PI * 2);
        this.ctx.stroke();
    }

    /**
     * @param {number} h hue in degrees [0, 360)
     * @param {number} s saturation [0, 1]
     * @param {number} v value [0, 1]
     */
    _hsvToRgb(h, s, v) {

        h = ((h % 360) + 360) % 360;

        const c = v * s;
        const x = c * (1 - Math.abs((h / 60) % 2 - 1));
        const m = v - c;

        let r1, g1, b1;

        if (h < 60) [r1, g1, b1] = [c, x, 0];
        else if (h < 120) [r1, g1, b1] = [x, c, 0];
        else if (h < 180) [r1, g1, b1] = [0, c, x];
        else if (h < 240) [r1, g1, b1] = [0, x, c];
        else if (h < 300) [r1, g1, b1] = [x, 0, c];
        else [r1, g1, b1] = [c, 0, x];

        return {
            r: Math.round((r1 + m) * 255),
            g: Math.round((g1 + m) * 255),
            b: Math.round((b1 + m) * 255)
        };
    }
}
