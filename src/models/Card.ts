export type CardType = "credit" | "debit" | "id" | "other";

export default class Card {
  readonly id: string;
  readonly brand?: string;
  readonly type: CardType;
  readonly holderName?: string;

  constructor(
    opts: {
      id?: string;
      brand?: string;
      type?: CardType;
      holderName?: string;
    } = {}
  ) {
    this.id = opts.id ?? Card.generateId();
    this.brand = opts.brand;
    this.type = opts.type ?? "other";
    this.holderName = opts.holderName;
  }

  static generateId(): string {
    return `card_${Math.random().toString(36).slice(2, 10)}`;
  }
}
