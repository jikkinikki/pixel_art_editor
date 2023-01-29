class ColorPalleteHandler {

    constructor() {

        this._currPallete = [];
        this._colorHtml = [];
    }

    setCurrPallete(pallete) {

        this._currPallete = pallete;
        this._colorHtml = [];

        const colorPalleteDiv = document.getElementById("color-pallete");

        for (let i = 0; i < pallete.pallete.length; i++) {
            const currColor = pallete.pallete[i];
            const newDiv = createElem("div", "", colorPalleteDiv, "", []);

            console.log(currColor.rgbaColor);

            newDiv.style.backgroundColor = currColor.rgbaColor;

            this._colorHtml.push(newDiv);

            newDiv.addEventListener("click", () => {

                colorManager.currColor = currColor;

                for (const iterator of object) {
                    
                }

                newDiv.classList.add("selected-color-in-pallete");
            })
        }
    }
}