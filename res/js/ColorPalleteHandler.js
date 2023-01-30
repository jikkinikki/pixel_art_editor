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

            newDiv.style.backgroundColor = currColor.rgbaColor;

            this._colorHtml.push(newDiv);

            newDiv.addEventListener("click", () => {

                colorManager.currColor = currColor;

                for (const elem of this._colorHtml) {
                    
                    elem.classList.remove("selected-color-in-pallete");
                }

                newDiv.classList.add("selected-color-in-pallete");
            })
        }
    }
}