"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Wallet_1 = __importDefault(require("./models/Wallet"));
const Card_1 = __importDefault(require("./models/Card"));
const w = new Wallet_1.default({
    couleur: "marron",
    proteCarte: true,
    poids: 115,
    marque: "MaMarque",
    initialMoney: 50,
});
console.log("Solde initial:", w.getMoney());
w.addMoney(20);
console.log("Après +20:", w.getMoney());
console.log("Suffit pour 100 ?", w.checkMoney(100));
const c = new Card_1.default({ brand: "Visa", type: "credit", holderName: "Hiratra" });
w.addCard(c);
console.log("Cartes:", w.listCards().map((x) => x.id));
w.lost();
console.log("Perdu? ", w.isLost(), "Solde:", w.getMoney());
