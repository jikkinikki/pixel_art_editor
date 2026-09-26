export function createElem(type, text, parent, id, classes) {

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

export function toPosDict(x, y) {

    return { x: x, y: y };
}

export function clamp(val, min, max) {

    return (Math.min(max, Math.max(val, min)));
}

export function getMousePos(canvas, evt) {
    var rect = canvas.getBoundingClientRect();
    return {
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top
    };
}

export function addListeners(elem, listeners, func) {

    for (const listener of listeners) {

        elem.addEventListener(listener, func);
    }
}

export function smoothScale(value, dir, round) {

    mod = Math.E;
    const val = dir > 0 ? value * mod : value * (1 / mod);

    console.log(Math.round(val), Math.E);
    return round ? Math.round(val) : val;
}