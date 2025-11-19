import Wallet from "./models/Wallet";
import Card from "./models/Card";

const w = new Wallet({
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
const c = new Card({ brand: "Visa", type: "credit", holderName: "Hiratra" });
w.addCard(c);
console.log(
  "Cartes:",
  w.listCards().map((x) => x.id)
);
w.lost();
console.log("Perdu? ", w.isLost(), "Solde:", w.getMoney());
