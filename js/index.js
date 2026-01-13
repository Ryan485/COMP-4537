import { UI } from "./UI.js";
import { USER_STRINGS } from "../lang/messages/en/user.js";

const appRoot = document.getElementById("app");
const ui = new UI(appRoot);

ui.onGo(() => {
    const raw = ui.getNumButtonsRaw().trim();
    const n = Number(raw);

    if (raw === "" || Number.isNaN(n) || !Number.isInteger(n)) {
        ui.showMessage(USER_STRINGS.ERROR_NOT_A_NUMBER);
        return;
    }

    if (n < 3 || n > 7) {
        ui.showMessage(USER_STRINGS.ERROR_RANGE);
        return;
    }

    ui.clearMessage();
    ui.showMessage(`OK: ${n}`); // TEMP: replace later with game start
});
