import { expect, it } from "vitest";
import { totals } from "./invoice";

it("groups VAT by rate and rounds like a printed invoice", () => {
  const t = totals([
    { description: "Tasarım", quantity: 10, price: 150, vat: 20 },
    { description: "Kitap", quantity: 3, price: 33.33, vat: 10 },
    { description: "Danışmanlık", quantity: 1, price: 500, vat: 20 },
    { description: "İhracat", quantity: 1, price: 100, vat: 0 },
  ]);
  expect(t.subtotal).toBe(2199.99);
  expect(t.vat).toEqual([{ rate: 10, base: 99.99, tax: 10 }, { rate: 20, base: 2000, tax: 400 }]);
  expect(t.taxTotal).toBe(410);
  expect(t.total).toBe(2609.99);
});
