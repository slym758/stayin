import { zipSync, strToU8 } from "fflate";
import { expect, it } from "vitest";
import mod from "./run";

it("extracts files, keeps folders in names and skips junk", async () => {
  const zip = zipSync({ "a.txt": strToU8("hi"), "img/b.png": strToU8("png"), "__MACOSX/._a.txt": strToU8("x"), "img/.DS_Store": strToU8("x") });
  const out = await mod.run([new File([zip as BlobPart], "z.zip", { type: "application/zip" })], {});
  expect(out.map((f) => [f.name, f.type])).toEqual([["a.txt", "text/plain"], ["img › b.png", "image/png"]]);
});
