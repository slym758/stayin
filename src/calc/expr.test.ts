import { describe, expect, it } from "vitest";
import { evaluate as ev } from "./expr";
import { parseDice } from "@/tools/utilities/dice-roller/dice";
import { weakPin } from "@/tools/security/pin-generator/pin";
import { WORDS } from "@/tools/security/passphrase-generator/words";

describe("expression evaluator", () => {
  it("follows precedence", () => {
    expect(ev("2+3*4")).toBe(14);
    expect(ev("(2+3)*4")).toBe(20);
    expect(ev("2^3^2")).toBe(512);
    expect(ev("-2^2")).toBe(-4);
    expect(ev("10/4")).toBe(2.5);
    expect(ev("0.1+0.2")).toBe(0.3);
    expect(ev("7 % 3")).toBe(1);
    expect(ev("50%")).toBe(0.5);
    expect(ev("200*15%")).toBe(30);
    expect(ev("5!")).toBe(120);
    expect(ev("3!^2")).toBe(36);
    expect(ev("2×3÷4")).toBe(1.5);
    expect(ev("1,5*2")).toBe(3);
  });
  it("handles functions, constants and implicit multiplication", () => {
    expect(ev("sin(30)")).toBe(0.5);
    expect(ev("sin30")).toBe(0.5);
    expect(ev("cos(180)")).toBe(-1);
    expect(ev("sin(180)")).toBe(0);
    expect(ev("tan(90)")).toBe(Infinity);
    expect(ev("sin(pi/2)", "rad")).toBe(1);
    expect(ev("asin(1)")).toBe(90);
    expect(ev("2pi", "rad")).toBeCloseTo(6.283185307, 8);
    expect(ev("3(4+1)")).toBe(15);
    expect(ev("sqrt(16)+√9")).toBe(7);
    expect(ev("ln(e)")).toBe(1);
    expect(ev("log(1000)")).toBe(3);
    expect(ev("|-5|+abs(-2)")).toBe(7);
    expect(ev("2ans", "deg", { ans: 21 })).toBe(42);
    expect(ev("(2+3")).toBe(5);
    expect(ev("0.5!")).toBeCloseTo(0.886226925, 8);
  });
  it("rejects garbage", () => {
    expect(() => ev("2+")).toThrow();
    expect(() => ev("foo(2)")).toThrow();
    expect(() => ev("2 $ 3")).toThrow();
  });
});

describe("random helpers", () => {
  it("parses dice notation", () => {
    expect(parseDice("2d6+3")).toEqual({ n: 2, sides: 6, mod: 3 });
    expect(parseDice("d20")).toEqual({ n: 1, sides: 20, mod: 0 });
    expect(parseDice("3z8-1")).toEqual({ n: 3, sides: 8, mod: -1 });
    expect(parseDice("0d6")).toBeNull();
    expect(parseDice("abc")).toBeNull();
  });
  it("flags guessable PINs", () => {
    for (const p of ["1111", "1234", "4321", "1987", "1212", "1221", "000000", "123456", "135531"]) expect(weakPin(p), p).toBe(true);
    for (const p of ["4829", "730518", "9163"]) expect(weakPin(p), p).toBe(false);
  });
  it("has big enough word lists", () => {
    expect(WORDS.en.length).toBeGreaterThanOrEqual(400);
    expect(WORDS.tr.length).toBeGreaterThanOrEqual(300);
  });
});
