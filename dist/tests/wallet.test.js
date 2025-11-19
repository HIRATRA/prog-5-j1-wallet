"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// tests/wallet.test.ts
const Wallet_1 = __importDefault(require("../src/models/Wallet"));
const Card_1 = __importDefault(require("../src/models/Card"));
describe("Wallet basic behaviour", () => {
    test("initial money and addMoney/getMoney", () => {
        const w = new Wallet_1.default({ initialMoney: 10 });
        expect(w.getMoney()).toBe(10);
        w.addMoney(5);
        expect(w.getMoney()).toBe(15);
    });
    test("checkMoney true/false", () => {
        const w = new Wallet_1.default({ initialMoney: 100 });
        expect(w.checkMoney(50)).toBeTruthy();
        expect(w.checkMoney(200)).toBeFalsy();
    });
    test("addCard and duplicate prevention", () => {
        const w = new Wallet_1.default();
        const card = new Card_1.default({ brand: "Master", type: "debit" });
        w.addCard(card);
        expect(w.listCards()).toHaveLength(1);
        expect(() => w.addCard(card)).toThrow();
    });
    test("lost empties money and sets lostState", () => {
        const w = new Wallet_1.default({ initialMoney: 200 });
        expect(w.getMoney()).toBe(200);
        w.lost();
        expect(w.isLost()).toBeTruthy();
        expect(w.getMoney()).toBe(0);
        expect(() => w.addMoney(10)).toThrow();
    });
    test("removeMoney validations", () => {
        const w = new Wallet_1.default({ initialMoney: 100 });
        w.removeMoney(30);
        expect(w.getMoney()).toBe(70);
        expect(() => w.removeMoney(1000)).toThrow();
    });
});
