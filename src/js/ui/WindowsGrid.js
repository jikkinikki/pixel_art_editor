import { createElem } from "../utils/common_functions.js";

export class WindowsGrid {

    constructor() {

        this.rootContainer = {
            dir: "h",
            html: createElem("div", "", mainTag, "", []),
            content: [],
            size: 1,
            id: 0,
            parent_id: "-"
        };

        // The sidebar (palette, current color, color picker) is laid out
        // entirely in CSS (see _sidebar.scss) rather than through this
        // container system, so it's just plain DOM here.
        const colorHandler = createElem("div", "", "", "color-handler", ["window"]);
        this._addConatiner(0, 1, colorHandler);

        createElem("div", "", colorHandler, "color-pallete", ["color-pallete"]);
        createElem("div", "", colorHandler, "curr-color-disp", []);

        const colorPickerWrapper = createElem("div", "", colorHandler, "", ["color-picker-wrapper"]);
        createElem("canvas", "", colorPickerWrapper, "colors-picker", []);

        const colorSlider = createElem("input", "", colorHandler, "color-picker-offset", ["hue-slider"]);
        colorSlider.type = "range";
        colorSlider.min = 0;
        colorSlider.max = 360;
        colorSlider.value = 0;

        const opacitySlider = createElem("input", "", colorHandler, "color-opacity-offset", ["opacity-slider"]);
        opacitySlider.type = "range";
        opacitySlider.min = 0;
        opacitySlider.max = 255;
        opacitySlider.value = 255;

        paintCanvasDiv.style.position = "relative";
        paintCanvasDiv.style.top = "0px";

        this._addConatiner(0, 2, createElem("div", "", "", "canvas-div", ["window"]), 0.7);

        // _addConatiner sets these inline as a side effect of registering
        // color-handler as canvas-div's sibling; strip them now that CSS owns
        // color-handler's own layout.
        colorHandler.style.removeProperty("display");
        colorHandler.style.removeProperty("width");
        colorHandler.style.removeProperty("height");

        this._addConatiner(2, 21, createElem("div", "", "", "tools", []));
        this._addConatiner(2, 24, createElem("div", "", "", "curr-tool-settings", []));
        this._addConatiner(2, 22, paintCanvasDiv);
        this._addConatiner(2, 25, createElem("div", "", "", "frame-layer-controls", []));
        this._addConatiner(2, 23, createElem("div", "", "", "layers-and-frames", []));

        this._changeSize(22, 0.88);
        this._changeSize(21, 0.03);

        this._setupDivLayout(2, [0.03, 0.03, 0.82, 0.03, 0.09])

        // <div id="layers-and-frames" class="center">

    }

    _getContainerFromId(container_id) {

        const containers = [this.rootContainer];

        for (let i = 0; i < 10000; i++) {

            if (containers.length == 0) {
                console.trace("id:", container_id, "missing");
                break;
            }

            const currContiner = containers.pop();

            if (currContiner.id == container_id)
                return currContiner;

            for (const childContainer of currContiner.content) {

                containers.push(childContainer);
            }
        }
    }

    _setupDivLayout(containerId, layout) {

        const container = this._getContainerFromId(containerId);
        let i = 0;

        if (container.dir == "h") {
            for (const childContainer of container.content) {

                childContainer.size = layout[i];
                childContainer.html.style.width = (childContainer.size * 100) + "%";

                i++
            }

        } else {

            for (const childContainer of container.content) {

                childContainer.size = layout[i];
                childContainer.html.style.height = (childContainer.size * 100) + "%";

                i++
            }
        }
    }

    _changeSize(container_id, size) {

        const targetContainer = this._getContainerFromId(container_id);
        const parentContiner = this._getContainerFromId(targetContainer.parent_id);
        let spaceReducer = (size - targetContainer.size) / parentContiner.content.length;

        if (parentContiner.dir == "h") {
            for (const childContainer of parentContiner.content) {

                if (childContainer != targetContainer) {
                    childContainer.size -= spaceReducer;
                    childContainer.html.style.width = (childContainer.size * 100) + "%";
                }
                else {
                    targetContainer.size = size;
                    targetContainer.html.style.width = (targetContainer.size * 100) + "%";
                }
            }

        } else {

            for (const childContainer of parentContiner.content) {

                if (childContainer != targetContainer) {
                    childContainer.size -= spaceReducer;
                    childContainer.html.style.height = (childContainer.size * 100) + "%";
                }
                else {
                    targetContainer.size = size;
                    targetContainer.html.style.height = (targetContainer.size * 100) + "%";
                }
            }
        }
    }

    _addConatiner(parent_id, container_id, other_html, _size) {

        const size = _size || 0.3
        const containers = [this.rootContainer];
        other_html.style.display = "inline-block";

        for (let i = 0; i < 10000; i++) {

            if (containers.length == 0) {
                console.log("parent id:", parent_id, "missing");
                break;
            }

            const currContiner = containers.pop();

            if (currContiner.id == parent_id) {

                if (other_html != "")
                    currContiner.html.appendChild(other_html);

                const newContainer = {
                    dir: "w",
                    html: other_html != "" ? other_html : createElem("div", "", currContiner.html, "", []),
                    content: [],
                    size: 1,
                    id: container_id,
                    parent_id: parent_id
                }

                let spaceReducer = 1 - size;

                if (currContiner.dir == "h") {

                    // currContiner.html.style.gridTemplateColumns = "1fr 1fr";

                    for (const childContainer of currContiner.content) {

                        // childContainer.html.style.width = `${99 / (currContiner.content.length)}%`;
                        childContainer.size *= spaceReducer;
                        childContainer.html.style.width = (childContainer.size * 100) + "%";
                        childContainer.html.style.height = "100%";
                    }

                    newContainer.size = currContiner.content.length == 0 ? 1 : size;
                    newContainer.html.style.width = (newContainer.size * 100) + "%";
                    newContainer.html.style.height = "100%";

                } else {

                    for (const childContainer of currContiner.content) {

                        childContainer.size *= spaceReducer;
                        childContainer.html.style.width = "100%";
                        childContainer.html.style.height = (childContainer.size * 100) + "%";
                    }

                    newContainer.size = currContiner.content.length == 0 ? 1 : size;
                    newContainer.html.style.height = (newContainer.size * 100) + "%";
                    newContainer.html.style.width = "100%";

                }

                currContiner.content.push(newContainer);


                break;
            }

            for (const childContainer of currContiner.content) {

                containers.push(childContainer);
            }
        }


    }

    addContent(id) {


    }
}

export const mainTag = document.getElementsByTagName("main")[0];

export const paintCanvasDiv = createElem("div", "", mainTag, "", []);
// const colorsDiv = createElem("div", "", document.body, "", []);
// const colorsDiv = createElem("div", "", document.body, "", []);
// const colorsDiv = createElem("div", "", document.body, "", []);


new WindowsGrid();

