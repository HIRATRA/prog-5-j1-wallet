"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Card {
    constructor(opts = {}) {
        this.id = opts.id ?? Card.generateId();
        this.brand = opts.brand;
        this.type = opts.type ?? "other";
        this.holderName = opts.holderName;
    }
    static generateId() {
        return `card_${Math.random().toString(36).slice(2, 10)}`;
    }
}
exports.default = Card;
