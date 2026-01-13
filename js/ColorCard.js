export class ColorCard {
    constructor(orderNumber, color) {
        this.orderNumber = orderNumber;
        this.color = color;

        this.el = document.createElement("button");
        this.el.type = "button";
        this.el.className = "color-card";
        this.el.style.backgroundColor = this.color;

        // default: show number until we hide later
        this.showNumber();

        // start disabled until game says otherwise
        this.disable();
    }

    mount(parent) {
        parent.append(this.el);
    }

    onClick(handler) {
        this.el.addEventListener("click", handler);
    }

    showNumber() {
        this.el.textContent = String(this.orderNumber);
    }

    hideNumber() {
        this.el.textContent = "";
    }

    enable() {
        this.el.disabled = false;
    }

    disable() {
        this.el.disabled = true;
    }

    setPosition(x, y) {
        this.el.style.left = `${x}px`;
        this.el.style.top = `${y}px`;
    }

    getSize() {
        return {
            w: this.el.offsetWidth,
            h: this.el.offsetHeight
        };
    }
}
