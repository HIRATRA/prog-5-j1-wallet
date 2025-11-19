// tests/wallet.test.ts
import Wallet from "../src/models/Wallet";
import Card from "../src/models/Card";

describe("Wallet basic behaviour", () => {
  test("initial money and addMoney/getMoney", () => {
    const w = new Wallet({ initialMoney: 10 });
    expect(w.getMoney()).toBe(10);
    w.addMoney(5);
    expect(w.getMoney()).toBe(15);
  });

  test("checkMoney true/false", () => {
    const w = new Wallet({ initialMoney: 100 });
    expect(w.checkMoney(50)).toBeTruthy();
    expect(w.checkMoney(200)).toBeFalsy();
  });

  test("addCard and duplicate prevention", () => {
    const w = new Wallet();
    const card = new Card({ brand: "Master", type: "debit" });
    w.addCard(card);
    expect(w.listCards()).toHaveLength(1);
    expect(() => w.addCard(card)).toThrow();
  });

  test("lost empties money and sets lostState", () => {
    const w = new Wallet({ initialMoney: 200 });
    expect(w.getMoney()).toBe(200);
    w.lost();
    expect(w.isLost()).toBeTruthy();
    expect(w.getMoney()).toBe(0);
    expect(() => w.addMoney(10)).toThrow();
  });

  test("removeMoney validations", () => {
    const w = new Wallet({ initialMoney: 100 });
    w.removeMoney(30);
    expect(w.getMoney()).toBe(70);
    expect(() => w.removeMoney(1000)).toThrow();
  });
});
