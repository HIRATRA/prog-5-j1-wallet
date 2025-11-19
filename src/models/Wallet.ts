import Card from "./Card";

export interface WalletOptions {
  couleur?: string;
  proteCarte?: boolean;
  poids?: number;
  marque?: string;
  initialMoney?: number;
}

export default class Wallet {
  couleur: string;
  proteCarte: boolean;
  poids: number;
  marque: string;
  private balance: number;
  private cards: Card[];
  private lostState: boolean;

  constructor(opts: WalletOptions = {}) {
    this.couleur = opts.couleur ?? "noir";
    this.proteCarte =
      typeof opts.proteCarte === "boolean" ? opts.proteCarte : true;
    this.poids =
      typeof opts.poids === "number" && opts.poids >= 0 ? opts.poids : 120;
    this.marque = opts.marque ?? "anonyme";
    this.balance =
      typeof opts.initialMoney === "number" && !Number.isNaN(opts.initialMoney)
        ? opts.initialMoney
        : 0;
    this.cards = [];
    this.lostState = false;
  }

  getMoney(): number {
    return this.balance;
  }

  addMoney(amount: number): void {
    if (this.lostState) {
      throw new Error(
        "Impossible d'ajouter de l'argent: le portefeuille est perdu."
      );
    }
    if (!isFinite(amount) || Number.isNaN(amount) || amount === 0) {
      throw new Error("Montant invalide. Doit être un nombre non nul et fini.");
    }
    this.balance += amount;
  }

  checkMoney(amount: number): boolean {
    if (!isFinite(amount) || Number.isNaN(amount) || amount < 0) {
      throw new Error("Montant de vérification invalide.");
    }
    return this.balance >= amount;
  }

  addCard(card: Card): void {
    if (this.lostState) {
      throw new Error(
        "Impossible d'ajouter une carte: le portefeuille est perdu."
      );
    }
    if (this.cards.some((c) => c.id === card.id)) {
      throw new Error("Carte déjà présente dans le portefeuille.");
    }
    this.cards.push(card);
  }

  listCards(): Card[] {
    return [...this.cards];
  }

  lost(): void {
    if (this.lostState) {
      // déjà perdu — pas d'effet secondaire
      return;
    }
    this.balance = 0;
    this.lostState = true;
    // Note: on ne supprime pas forcément les cartes physiques de l'objet,
    // mais l'état 'lostState' indique qu'elles ne sont plus utilisables.
  }

  isLost(): boolean {
    return this.lostState;
  }

  removeMoney(amount: number): void {
    if (this.lostState) {
      throw new Error("Impossible: portefeuille perdu.");
    }
    if (!isFinite(amount) || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Montant invalide.");
    }
    if (amount > this.balance) {
      throw new Error("Fonds insuffisants.");
    }
    this.balance -= amount;
  }
}
