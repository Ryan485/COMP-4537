import { USER_STRINGS } from "../lang/messages/en/user.js";

export class UI {
    constructor(rootElement) {
        this.root = rootElement;

        // Label
        this.label = document.createElement("label");
        this.label.textContent = USER_STRINGS.LABEL_NUM_BUTTONS;

        // Input
        this.input = document.createElement("input");
        this.input.type = "text";
        this.input.autocomplete = "off";

        // Go
        this.goButton = document.createElement("button");
        this.goButton.type = "button";
        this.goButton.textContent = USER_STRINGS.BTN_GO;

        // Controls row
        this.controlsRow = document.createElement("div");
        this.controlsRow.className = "controls-row";
        this.controlsRow.append(this.input, this.goButton);

        // Message
        this.message = document.createElement("p");
        this.message.className = "message";

        this.root.append(this.label, this.controlsRow, this.message);
    }

    onGo(handler) {
        this.goButton.addEventListener("click", handler);
    }

    getNumButtonsRaw() {
        return this.input.value;
    }

    getTopOffset() {
        return Math.floor(this.message.getBoundingClientRect().bottom + 10);
    }


    getPlayAreaTopOffset() {
        // bottom of message line + a small gap
        return Math.floor(this.message.getBoundingClientRect().bottom + 10);
    }

    showMessage(text) {
        this.message.textContent = text;
    }

    clearMessage() {
        this.message.textContent = "";
    }

    clearGameArea() {
        this.gameArea.innerHTML = "";
    }

    clearCards() {
        document.querySelectorAll(".color-card").forEach((el) => el.remove());
    }

    getGameArea() {
        return this.gameArea;
    }
}
