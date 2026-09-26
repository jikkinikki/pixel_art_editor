export class ElementsHandler {

    constructor() {


    }

    newNumberInputElem(parent, value, min, max, id, classes) {

        const newElem = this._createElem("input", "", parent, id, classes);

        newElem.type = "number";

        if (value != "")
            newElem.value = value;

        if (min != "")
            newElem.min = min;

        if (max != "")
            newElem.max = max;

        return newElem;
    }

    addListener(elem, type, func){

        elem.addEventListener(type, func);

        return elem;
    }

    _createElem(type, text, parent, id, classes) {

        const newElem = document.createElement(type);

        newElem.innerText = text;

        if (parent != "")
            parent.appendChild(newElem);

        if (id != "")
            newElem.id = id;

        for (const className of classes) {

            newElem.classList.add(className)
        }

        return newElem;
    }
}