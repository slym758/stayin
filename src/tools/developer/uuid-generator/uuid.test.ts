import { expect, it } from "vitest";
import { uuidV4, uuidV7 } from "./uuid";

it("produces valid v4 and v7", () => {
  expect(uuidV4()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  const v7 = uuidV7(0x0123456789ab);
  expect(v7).toMatch(/^01234567-89ab-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
