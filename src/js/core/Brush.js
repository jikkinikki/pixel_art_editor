/**
 * @typedef {Object} BrushColor
 * @property {Uint8Array} rgb
 * @property {Uint16Array} a
 */

export default class Brush {

    constructor() {

        this._shapesData = {

            "rect": {

                /**
                 * @param {number} width
                 * @param {number} height
                 */
                "toPixels": (width, height) => {

                    let pixels = [];

                    for (let x = 0; x < width; x++) {

                        for (let y = 0; y < height; y++) {

                            pixels.push({ x, y });
                        }
                    }

                    return pixels;
                },

                /**
                 * @param {number} width
                 * @param {number} height
                 * @param {number} thickness
                 */
                "toOutlinePixels": (width, height, thickness) => {

                    let pixels = [];

                    for (let x = 0; x < width; x++) {

                        for (let y = 0; y < height; y++) {

                            if (x < thickness || y < thickness || x >= width - thickness || y >= height - thickness)
                                pixels.push({ x, y });
                        }
                    }

                    return pixels;
                }
            },

            "circle": {

                /**
                 * @param {number} width
                 * @param {number} height
                 */
                "toPixels": (width, height) => {

                    let pixels = [];
                    const centerX = width / 2;
                    const centerY = height / 2;
                    const radiusX = width / 2 - 0.5 || 1;
                    const radiusY = height / 2 - 0.5 || 1;

                    for (let x = 0; x < width; x++) {

                        for (let y = 0; y < height; y++) {

                            const normX = (x - centerX) / radiusX;
                            const normY = (y - centerY) / radiusY;

                            if (normX * normX + normY * normY <= 1)
                                pixels.push({ x, y });
                        }
                    }

                    return pixels;
                },

                /**
                 * @param {number} width
                 * @param {number} height
                 * @param {number} thickness
                 */
                "toOutlinePixels": (width, height, thickness) => {

                    const centerX = width / 2;
                    const centerY = height / 2;
                    const innerRadiusX = Math.max(width / 2 - 0.5 - thickness, 0) || 1;
                    const innerRadiusY = Math.max(height / 2 - 0.5 - thickness, 0) || 1;

                    return this._shapesData["circle"].toPixels(width, height).filter(pixel => {

                        const normX = (pixel.x - centerX) / innerRadiusX;
                        const normY = (pixel.y - centerY) / innerRadiusY;

                        return normX * normX + normY * normY >= 1;
                    });
                }
            }
        };

        this._shape = "rect";
        this._width = 1;
        this._height = 1;
        this._color = null;
    }

    /**
     * @returns {string[]}
     */
    getShapeNames() {

        return Object.keys(this._shapesData);
    }

    /**
     * @returns {string}
     */
    getShape() {

        return this._shape;
    }

    /**
     * @param {string} shape
     */
    setShape(shape) {

        if (!(shape in this._shapesData)) {

            console.trace("shape does not exist");
            return;
        }

        this._shape = shape;
    }

    /**
     * @param {number} width
     * @param {number} [height]
     */
    setSize(width, height) {

        this._width = width;
        this._height = height == null ? width : height;
    }

    /**
     * @param {BrushColor} color
     */
    setColor(color) {

        this._color = color;
    }

    /**
     * @param {number} xStart
     * @param {number} yStart
     */
    getPixels(xStart, yStart) {

        return this._shapesData[this._shape].toPixels(this._width, this._height).map(pixel => ({

            x: xStart + pixel.x,
            y: yStart + pixel.y,
            color: this._color
        }));
    }

    /**
     * @param {number} xStart
     * @param {number} yStart
     * @param {number} thickness
     */
    getOutlinePixels(xStart, yStart, thickness) {

        return this._shapesData[this._shape].toOutlinePixels(this._width, this._height, thickness).map(pixel => ({

            x: xStart + pixel.x,
            y: yStart + pixel.y,
            color: this._color
        }));
    }
}
