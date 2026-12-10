import { describe, expect, it } from "vitest";
import { C128, code128, ean13, ean8, gs1Check, upca } from "./barcode";
import { describePayload } from "../qr-scanner/payload";
import { mecard, vcard } from "../_lib/vcard";

describe("barcodes", () => {
  it("computes GS1 check digits", () => {
    expect(gs1Check("400638133393")).toBe(1); // 4006381333931
    expect(gs1Check("9638507")).toBe(4); // EAN-8 96385074
    expect(gs1Check("03600029145")).toBe(2); // UPC-A 036000291452
  });
  it("encodes EAN-13 / EAN-8 / UPC-A with the right module counts", () => {
    const e = ean13("400638133393");
    expect(e.text).toBe("4006381333931");
    expect(e.modules).toHaveLength(95);
    // first digit 4 → parity LGLLGG; digit 0 in L = 0001101
    expect(e.modules.slice(3, 10)).toBe("0001101");
    expect(ean8("9638507").modules).toHaveLength(67);
    expect(upca("03600029145").text).toBe("036000291452");
    expect(() => ean13("4006381333932")).toThrow(/check:1/);
    expect(() => ean13("12ab")).toThrow();
  });
  it("has a consistent Code 128 table", () => {
    expect(C128).toHaveLength(107);
    expect(new Set(C128).size).toBe(107);
    C128.slice(0, 106).forEach((w) => {
      expect([...w].reduce((s, n) => s + Number(n), 0)).toBe(11);
      expect((Number(w[0]) + Number(w[2]) + Number(w[4])) % 2).toBe(0); // bars always sum even
    });
    expect([...C128[106]].reduce((s, n) => s + Number(n), 0)).toBe(13);
  });
  it("encodes Code 128", () => {
    // start B (104) + 'A'(33) + check (104 + 33) % 103 = 34 + stop → 11*3 + 13
    const a = code128("A");
    expect(a.modules).toHaveLength(46);
    expect(a.modules.startsWith("11010010000")).toBe(true); // start B
    expect(code128("123456").modules).toHaveLength(11 * 5 + 13); // set C: start + 3 pairs + check + stop
    expect(() => code128("ç")).toThrow();
  });
});

describe("QR payloads", () => {
  it("parses Wi-Fi, contacts and links", () => {
    const w = describePayload("WIFI:T:WPA;S:Ev\\;Ağı;P:gizli123;;", "tr");
    expect(w.kind).toBe("Wi-Fi");
    expect(w.rows[0]).toEqual(["Ağ adı", "Ev;Ağı"]);
    expect(w.rows[1]).toEqual(["Şifre", "gizli123"]);
    const c = { first: "Ayşe", last: "Yılmaz", org: "Anadolu A.Ş.", title: "", phone: "", mobile: "+905321112233", email: "ayse@ornek.com", url: "", street: "", city: "İzmir", zip: "", country: "", note: "" };
    const v = describePayload(vcard(c), "en");
    expect(v.kind).toBe("Contact");
    expect(v.rows).toContainEqual(["Name", "Ayşe Yılmaz"]);
    expect(v.rows).toContainEqual(["Phone", "+905321112233"]);
    expect(describePayload(mecard(c), "en").rows).toContainEqual(["Email", "ayse@ornek.com"]);
    expect(describePayload("https://example.com/x", "en").url).toBe("https://example.com/x");
    expect(describePayload("geo:41.0,29.0", "tr").kind).toBe("Konum");
  });
});
