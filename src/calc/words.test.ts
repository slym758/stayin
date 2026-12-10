import { describe, expect, it } from "vitest";
import { amountInWords, fromRoman, intToWords, numberToWords, toRoman } from "./words";

describe("number words", () => {
  it("turkish", () => {
    expect(intToWords(BigInt(1000), "tr")).toBe("bin");
    expect(intToWords(BigInt(1100), "tr")).toBe("bin yüz");
    expect(intToWords(BigInt(2026), "tr")).toBe("iki bin yirmi altı");
    expect(intToWords(BigInt(101001), "tr")).toBe("yüz bir bin bir");
    expect(intToWords(BigInt(1000000), "tr")).toBe("bir milyon");
    expect(numberToWords("3,05", "tr")).toBe("üç virgül sıfır beş");
  });
  it("english", () => {
    expect(intToWords(BigInt(2026), "en")).toBe("two thousand twenty-six");
    expect(intToWords(BigInt(115), "en")).toBe("one hundred fifteen");
    expect(numberToWords("-12.5", "en")).toBe("minus twelve point five");
  });
  it("amounts", () => {
    expect(amountInWords("1.234,50", "TRY", "tr")).toBe("bin iki yüz otuz dört Türk lirası elli kuruş");
    expect(amountInWords("1234,50", "TRY", "tr", true)).toBe("Yalnız binikiyüzotuzdört Türk lirası elli kuruş");
    expect(amountInWords("1.01", "USD", "en")).toBe("one US dollar and one cent");
  });
  it("roman", () => {
    expect(toRoman(2026)).toBe("MMXXVI");
    expect(fromRoman("mcmxciv")).toBe(1994);
    expect(() => fromRoman("IIII")).toThrow();
  });
});
