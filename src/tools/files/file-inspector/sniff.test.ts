import { expect, it } from "vitest";
import { extensionMismatch, sniff } from "./sniff";

const b = (...x: number[]) => new Uint8Array(x);

it("recognises common signatures", () => {
  expect(sniff(b(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a))?.label).toBe("PNG");
  expect(sniff(b(0x25, 0x50, 0x44, 0x46, 0x2d, 0x31))?.type).toBe("application/pdf");
  expect(sniff(b(0, 0, 0, 0x20, 0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63))?.label).toBe("HEIC");
  expect(sniff(new TextEncoder().encode("ad,soyad\nA,B"))?.type).toBe("text/plain");
  expect(sniff(b(0x00, 0x01, 0x02, 0xff, 0xfe)) ).toBeNull();
});

it("flags a renamed executable", () => {
  const exe = sniff(b(0x4d, 0x5a, 0x90, 0x00));
  expect(extensionMismatch("fatura.pdf", exe)).toBe(true);
  expect(extensionMismatch("setup.exe", exe)).toBe(false);
  expect(extensionMismatch("rapor.docx", sniff(b(0x50, 0x4b, 0x03, 0x04)))).toBe(false);
});
