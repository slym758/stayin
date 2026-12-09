import { expect, it } from "vitest";
import { digestHex } from "./hash";

it("matches known SHA-256", async () => {
  expect(await digestHex(new TextEncoder().encode("abc"), "SHA-256")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
});
