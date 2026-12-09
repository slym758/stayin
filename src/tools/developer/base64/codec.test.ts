import { expect, it } from "vitest";
import { decodeBase64, encodeBase64 } from "./codec";

it("round-trips UTF-8", () => {
  const s = "Merhaba dünya ğüşiöç 🙂";
  expect(decodeBase64(encodeBase64(s))).toBe(s);
  expect(encodeBase64("hi?>")).toBe("aGk/Pg==");
  expect(encodeBase64("hi?>", true)).toBe("aGk_Pg");
  expect(decodeBase64("aGk_Pg")).toBe("hi?>");
});

it("rejects invalid input", () => {
  expect(() => decodeBase64("***")).toThrow();
});
