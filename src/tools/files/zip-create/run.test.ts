import { unzipSync, strFromU8 } from "fflate";
import { expect, it } from "vitest";
import mod, { uniqueNames } from "./run";

it("numbers duplicate names", () => {
  expect(uniqueNames(["a.txt", "b", "a.txt", "b", "a.txt"])).toEqual(["a.txt", "b", "a (2).txt", "b (2)", "a (3).txt"]);
});

it("writes a ZIP that unzips to the same files", async () => {
  const [zip] = await mod.run([new File(["merhaba ğüş"], "a.txt"), new File(["x"], "a.txt")], { level: 9, name: "test" });
  expect(zip.name).toBe("test.zip");
  const out = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  expect(Object.keys(out)).toEqual(["a.txt", "a (2).txt"]);
  expect(strFromU8(out["a.txt"])).toBe("merhaba ğüş");
});
