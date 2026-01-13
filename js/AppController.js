import { UI } from "./UI.js";
import { MemoryGame } from "./MemoryGame.js";
import { USER_STRINGS } from "../lang/messages/en/user.js";

export class AppController {
    constructor(rootElement) {
        this.ui = new UI(rootElement);

        this.ui.onGo(() => {
            this.handleGo();
        });
    }

    handleGo() {
        const raw = this.ui.getNumButtonsRaw().trim();
        const n = Number(raw);

        if (raw === "" || Number.isNaN(n) || !Number.isInteger(n)) {
            this.ui.showMessage(USER_STRINGS.ERROR_NOT_A_NUMBER);
            return;
        }

        if (n < 3 || n > 7) {
            this.ui.showMessage(USER_STRINGS.ERROR_RANGE);
            return;
        }

        this.ui.clearMessage();

        // Start a new game (removes existing buttons/state)
        this.game = new MemoryGame(this.ui);
        this.game.start(n);
    }
}
