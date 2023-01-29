function createElem(type, text, parent, id, classes) {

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

function clamp(val, min, max) {

    return (Math.min(max, Math.max(val, min)));
}

function getMousePos(canvas, evt) {
    var rect = canvas.getBoundingClientRect();
    return {
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top
    };
}