import { colorMethods } from "../init/on_page_load.js";

export class ColorPallete {

    constructor() {

        // this.pallete = [];
        this.pallete = this._generateRandomPallete(40);
    }

    _generateRandomPallete(count) {

        const colors = [];

        for (let i = 0; i < count; i++) {

            // colors.push(new Color(Math.random() * 255, Math.random() * 255, Math.random() * 255, 1))
            colors.push(colorMethods.getNewColor(Math.random() * 255, Math.random() * 255, Math.random() * 255, 255, true));
        }
        return colors;
    }
}