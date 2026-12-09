import { expect, it } from "vitest";
import { encodeBase64 } from "../base64/codec";
import { claimDate, decodeJwt } from "./decode";

const token = [encodeBase64('{"alg":"HS256","typ":"JWT"}', true), encodeBase64('{"sub":"42","name":"Ayşe","exp":1700000000}', true), "sig"].join(".");

it("decodes header and payload", () => {
  const d = decodeJwt(`Bearer ${token}`);
  expect(d.header.alg).toBe("HS256");
  expect(d.payload.name).toBe("Ayşe");
  expect(claimDate(d.payload.exp)?.toISOString()).toBe("2023-11-14T22:13:20.000Z");
});

it("rejects non-tokens", () => {
  expect(() => decodeJwt("hello")).toThrow();
});
