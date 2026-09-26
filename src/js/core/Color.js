export class ColorMethods {

    getNewColor(r, g, b, a) {

        return {

            rgb: new Uint8Array([r, g, b]),
            a: new Uint16Array([a]),
        }

        // console.log(asd);
    }

    getEmptyColor() {

        return {

            rgb: new Uint8Array([0, 0, 0]),
            a: new Uint16Array([0]),
        };
    }

    getColorString(color) {

        return `rgba(${color.rgb[0]}, ${color.rgb[1]}, ${color.rgb[2]}, ${color.a[0] / 255})`
    }

    checkIfSameColors(color1, color2) {

        if (color1.rgb[0] == color2.rgb[0] && color1.rgb[1] == color2.rgb[1] && color1.rgb[2] == color2.rgb[2] && color1.a[0] == color2.a[0])
            return true;

        return false;
    }
}