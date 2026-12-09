import { expect, it } from "vitest";
import { parseAmount, vat } from "./vat";

it("adds and removes VAT", () => {
  expect(vat(1000, 20, "add")).toEqual({ net: 1000, tax: 200, gross: 1200 });
  expect(vat(1200, 20, "remove")).toEqual({ net: 1000, tax: 200, gross: 1200 });
  expect(vat(99.99, 10, "remove")).toEqual({ net: 90.9, tax: 9.09, gross: 99.99 });
});

it("reads Turkish and English number formats", () => {
  expect(parseAmount("1.234,56")).toBe(1234.56);
  expect(parseAmount("1,234.56")).toBe(1234.56);
  expect(parseAmount("1.000")).toBe(1000);
  expect(parseAmount("12,5")).toBe(12.5);
  expect(parseAmount("0.500")).toBe(0.5);
  expect(parseAmount("₺ 250")).toBe(250);
  expect(parseAmount("")).toBeNaN();
});
