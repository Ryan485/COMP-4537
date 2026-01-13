import { USER_STRINGS } from "../lang/messages/en/user.js";
import { ColorCard } from "./ColorCard.js";

export class MemoryGame {
    constructor(ui) {
        this.ui = ui;
        this.cards = [];
        this.expected = 1;
        this.isScrambling = false;
    }

    async start(n) {
        // new game must remove existing buttons/state
        this.ui.clearCards();
        this.cards = [];
        this.expected = 1;

        this.ui.showMessage(USER_STRINGS.STATUS_SHOWING);

        // create cards in a row first
        this.createCardsInRow(n);

        // pause n seconds
        await this.sleep(n * 1000);

        // scramble n times (every 2s)
        this.ui.showMessage(USER_STRINGS.STATUS_SCRAMBLING);
        this.isScrambling = true;
        this.disableAll();

        for (let i = 0; i < n; i++) {
            this.scrambleOnce();
            await this.sleep(2000);
        }

        // now guessing phase
        this.isScrambling = false;
        this.hideAllNumbers();
        this.enableAll();
        this.ui.showMessage(USER_STRINGS.STATUS_GUESSING);
    }

    createCardsInRow(n) {
        const area = document.body;

        for (let i = 1; i <= n; i++) {
            const color = this.randomColor();
            const card = new ColorCard(i, color);

            card.mount(area);

            // click handler
            card.onClick(() => {
                this.handleCardClick(card);
            });

            this.cards.push(card);
        }

        // place them in a row at the top-left inside the game area
        // (must wait a tick so offsetWidth/Height are measurable)
        requestAnimationFrame(() => {
            const gap = 10;
            let x = 10;
            const y = this.ui.getPlayAreaTopOffset();

            for (const card of this.cards) {
                card.setPosition(x, y);
                const { w } = card.getSize();
                x += w + gap;
            }

            // during showing/scrambling, still not clickable
            this.disableAll();
        });
    }

    handleCardClick(card) {
        if (this.isScrambling) return; // extra safety (also disabled anyway)

        if (card.orderNumber === this.expected) {
            card.showNumber();
            this.expected++;

            if (this.expected > this.cards.length) {
                this.ui.showMessage(USER_STRINGS.MSG_EXCELLENT);
                this.disableAll();
            }
            return;
        }

        // wrong
        this.ui.showMessage(USER_STRINGS.MSG_WRONG);
        this.revealAllNumbers();
        this.disableAll();
    }

    scrambleOnce() {
        // MUST read these every time
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // prevent overlap with UI controls
        const topOffset = this.ui.getTopOffset();

        for (const card of this.cards) {
            const { w, h } = card.getSize();

            const maxX = Math.max(0, vw - w);
            const maxY = Math.max(0, vh - h);

            const x = this.randInt(0, maxX);

            const yMin = Math.min(topOffset, maxY);
            const y = this.randInt(yMin, maxY);

            card.setPosition(x, y);
        }
    }




    hideAllNumbers() {
        for (const card of this.cards) card.hideNumber();
    }

    revealAllNumbers() {
        for (const card of this.cards) card.showNumber();
    }

    disableAll() {
        for (const card of this.cards) card.disable();
    }

    enableAll() {
        for (const card of this.cards) card.enable();
    }

    randomColor() {
        // random bright-ish color
        const r = this.randInt(40, 235);
        const g = this.randInt(40, 235);
        const b = this.randInt(40, 235);
        return `rgb(${r}, ${g}, ${b})`;
    }

    randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
