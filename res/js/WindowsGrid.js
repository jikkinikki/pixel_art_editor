class WindowsGrid {

    constructor() {

        this.rootContainer = {
            dir: "h",
            html: createElem("div", "", mainTag, "", []),
            content: [],
            size: 1,
            id: 0,
            parent_id: "-"
        };

        this.addConatiner(0, 1, createElem("div", "", "", "color-handler", ["window"]));

        this.addConatiner(1, -1, createElem("div", "", "", "color-pallete", ["color-pallete"]));

        const canvasSetup = createElem("div", "", "", "", []);
        createElem("canvas", "", canvasSetup, "colors-picker", []);
        this.addConatiner(1, -1, canvasSetup);

        const colorSlider = createElem("input", "", "", "color-picker-offset", []);
        colorSlider.type = "range";
        colorSlider.min = 0;
        colorSlider.max = 255;
        this.addConatiner(1, -1, colorSlider);


        this.addConatiner(0, 2, createElem("div", "", "", "canvas-div", ["window"]), 0.7);
        this.addConatiner(2, 21, createElem("div", "", "", "tools", []));
        this.addConatiner(2, 24, createElem("div", "", "", "curr-tool-settings", []));
        this.addConatiner(2, 22, paintCanvasDiv);
        this.addConatiner(2, 23, createElem("div", "", "", "layers-and-frames", []));

        this.changeSize(22, 0.88);
        this.changeSize(21, 0.03);

        this.setupDivLayout(1, [0.5, 0.45, 0.05])
        this.setupDivLayout(2, [0.03, 0.03, 0.82, 0.12])

        // <div id="layers-and-frames" class="center">

    }

    getContainerFromId(container_id) {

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

    setupDivLayout(containerId, layout) {

        const container = this.getContainerFromId(containerId);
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

    changeSize(container_id, size) {

        const targetContainer = this.getContainerFromId(container_id);
        const parentContiner = this.getContainerFromId(targetContainer.parent_id);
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

    addConatiner(parent_id, container_id, other_html, _size) {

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

const mainTag = document.getElementsByTagName("main")[0];

const paintCanvasDiv = createElem("div", "", mainTag, "", []);
// const colorsDiv = createElem("div", "", document.body, "", []);
// const colorsDiv = createElem("div", "", document.body, "", []);
// const colorsDiv = createElem("div", "", document.body, "", []);


new WindowsGrid();

