class ColorPallete {

    constructor() {

        this.pallete = [];
        this.pallete = this.generateRandomPallete(40);
    }

    generateRandomPallete(count) {

        const colors = [];

        for (let i = 0; i < count; i++) {

            colors.push(new Color(Math.random() * 255, Math.random() * 255, Math.random() * 255, 1))
        }

        return colors;
    }
}