class Color {

    constructor(r, g, b, a) {

        this.r = r;
        this.g = g;
        this.b = b;
        this.a = a;
        this.isColor = true;
    }

    get rgbaColor() {

        if (this.isColor)
            return `rgba(${this.r}, ${this.g}, ${this.b}, ${this.a})`

        return "none";
    }

    setToNoColor() {

        this.isColor = false;
        return this;
    }

    checkIfSame(otherColor) {

        if (!otherColor.isColor && !this.isColor)
            return true;

        if (this.r == otherColor.r && this.g == otherColor.g && this.b == otherColor.b && this.a == otherColor.a)
            return true;

        return false;
    }
}