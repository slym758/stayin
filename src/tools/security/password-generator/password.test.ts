import { expect, it } from "vitest";
import { entropyBits, generatePassword, type PasswordOptions } from "./password";

const o: PasswordOptions = { length: 20, lower: true, upper: true, digits: true, symbols: false, unambiguous: true };

it("honours length, sets and look-alike removal", () => {
  for (let i = 0; i < 50; i++) {
    const p = generatePassword(o);
    expect(p).toHaveLength(20);
    expect(p).toMatch(/[a-z]/);
    expect(p).toMatch(/[A-Z]/);
    expect(p).toMatch(/\d/);
    expect(p).not.toMatch(/[0O1lI]/);
  }
});

it("estimates entropy", () => {
  expect(entropyBits({ ...o, upper: false, digits: false, unambiguous: false })).toBe(94);
  expect(generatePassword({ ...o, lower: false, upper: false, digits: false })).toBe("");
});
