import { describe, expect, it } from "vitest";
import { ALL_OPS as OPS } from ".";
import { defaults } from "./types";
import { fancy, plainText, slugify, toCase, upsideDown } from "./text";

const run = (id: string, t: string, p = {}) => OPS[id].fn(t, { ...defaults(OPS[id]), ...p }, "en");

describe("text ops", () => {
  it("every op handles its own sample and empty text", () => {
    for (const [id, op] of Object.entries(OPS)) {
      if (!op.sampleFails) expect(() => op.fn(op.sample.tr, defaults(op), "tr"), id).not.toThrow();
      expect(() => op.fn("", defaults(op), "en"), id).not.toThrow();
    }
  });
  it("converts cases", () => {
    expect(toCase("lastOrderDate", "snake")).toBe("last_order_date");
    expect(toCase("HTTPRequest count", "kebab")).toBe("http-request-count");
    expect(toCase("user name", "pascal")).toBe("UserName");
    expect(toCase("user name", "constant")).toBe("USER_NAME");
    expect(toCase("istanbul", "upper", "tr")).toBe("İSTANBUL");
  });
  it("slugifies Turkish", () => expect(slugify("Çağdaş Şehirde Güzel Öğün: 10 İpucu!")).toBe("cagdas-sehirde-guzel-ogun-10-ipucu"));
  it("styles and un-styles text", () => {
    expect(fancy("Ab1", "bold")).toBe("𝐀𝐛𝟏");
    expect(plainText(fancy("Hello 2026", "bold"))).toBe("Hello 2026");
    expect(plainText(fancy("hello", "smallCaps"))).toBe("hello");
    expect(plainText(fancy("Hi", "strike"))).toBe("Hi");
    expect(upsideDown("ab")).toBe("qɐ");
  });
  it("extracts", () => {
    expect(run("extract-emails", "a@b.co, x@y.org a@b.co")).toBe("a@b.co\nx@y.org");
    expect(run("extract-urls", "see https://a.com/x?y=1, and http://b.org.")).toBe("https://a.com/x?y=1\nhttp://b.org");
    expect(run("extract-hashtags", "#a #b#c x#d")).toBe("#a\n#b");
  });
  it("edits lines", () => {
    expect(run("remove-duplicate-lines", "a\nA\na \nb", { ignoreCase: true })).toBe("a\nb");
    expect(run("line-numbers", "x\ny")).toBe("1. x\n2. y");
    expect(run("line-numbers", "1. x\n2) y", { mode: "remove" })).toBe("x\ny");
    expect(run("find-replace", "Cat cat category", { find: "cat", replace: "dog", word: true })).toBe("dog dog category");
    expect(run("find-replace", "a1b22", { find: "\\d+", replace: "#", regex: true })).toBe("a#b#");
    expect(run("text-cleaner", "  a   b \n\n\n\nc")).toBe("a b\n\nc");
  });
  it("strips tags", () => expect(run("strip-html-tags", "<p>a &amp; <b>b</b></p><script>x</script>")).toBe("a & b"));
});

describe("more text ops", () => {
  it("counts, wraps, prefixes and spells", () => {
    expect(OPS["word-frequency"].fn("a elma Elma armut", { top: 5, min: 2 }, "tr").split("\n")[0]).toBe("elma\t2\t66.7%");
    expect(OPS["wrap-text"].fn("aa bb cc dd", { width: 5, hard: false }, "en")).toBe("aa bb\ncc dd");
    expect(OPS["wrap-text"].fn("abcdefgh", { width: 3, hard: true }, "en")).toBe("abc\ndef\ngh");
    expect(OPS["add-prefix-suffix"].fn("x\n\ny", { pre: "{n}. ", suf: ";", skip: true }, "en")).toBe("1. x;\n\n3. y;");
    expect(OPS["nato-alphabet"].fn("Ab 1", { alpha: "nato" }, "en")).toBe("Alfa Bravo / One");
    expect(OPS["nato-alphabet"].fn("Çi", { alpha: "tr" }, "tr")).toBe("Çanakkale İzmir");
  });
});

describe("list and letter ops", () => {
  it("works", () => {
    expect(OPS["reverse-text"].fn("ab cd", { mode: "chars" }, "en")).toBe("dc ba");
    expect(OPS["reverse-text"].fn("ab cd", { mode: "words" }, "en")).toBe("cd ab");
    expect(OPS["reverse-text"].fn("ab cd", { mode: "each" }, "en")).toBe("ba dc");
    expect(OPS["turkish-to-ascii"].fn("Çağrı İĞDIR", {}, "tr")).toBe("Cagri IGDIR");
    expect(OPS["join-lines"].fn("a\n\nb", { sep: ", ", wrap: "'", skip: true }, "en")).toBe("'a', 'b'");
    expect(OPS["split-to-lines"].fn('a, b;"c"', { sep: "", trim: true }, "en")).toBe("a\nb\nc");
    expect(OPS["acronym-generator"].fn("yapay zekâ ve makine öğrenmesi", { dots: false, small: true }, "tr")).toBe("YZMÖ");
    expect(OPS["acronym-generator"].fn("as soon as possible", { dots: true, small: true }, "en")).toBe("A.S.A.P.");
  });
});

describe("cleanup ops", () => {
  it("works", () => {
    expect(OPS["remove-punctuation"].fn("Ali'nin, 3 kedi!", { keepApos: true, digits: true }, "tr")).toBe("Ali'nin kedi");
    expect(OPS["remove-line-breaks"].fn("a b\nc-\nd\n\ne\nf", { keepPara: true, hyphen: true }, "en")).toBe("a b cd\n\ne f");
    expect(OPS["alternating-case"].fn("abc d", { mode: "alt" }, "en")).toBe("aBc D");
    expect(OPS["alternating-case"].fn("iİ", { mode: "invert" }, "tr")).toBe("İi");
    expect(OPS["text-repeater"].fn("x", { times: 3, sep: "comma", num: false }, "en")).toBe("x, x, x");
  });
});

describe("accents and sorting", () => {
  it("works", () => {
    expect(OPS["remove-accents"].fn("Crème Łódź Çağ", { keepTr: true }, "en")).toBe("Creme Lodz Çağ");
    expect(OPS["remove-accents"].fn("Çağ", { keepTr: false }, "en")).toBe("Cag");
    expect(OPS["sort-words"].fn("çilek ceviz dut", { order: "az", unique: false }, "tr")).toBe("ceviz çilek dut");
    expect(OPS["sentence-per-line"].fn("Bir. İki? Üç!", {}, "tr")).toBe("Bir.\nİki?\nÜç!");
  });
});

describe("letters, indent, list markers", () => {
  it("works", () => {
    expect(OPS["letter-frequency"].fn("aAb!", { case: false, all: false }, "en").split("\n")[0]).toBe("a\t2\t66.7%");
    expect(OPS["indent-text"].fn("  a\n    b", { dir: "dedent", size: 2, tab: false }, "en")).toBe("a\n  b");
    expect(OPS["indent-text"].fn("a\n\nb", { dir: "add", size: 2, tab: false }, "en")).toBe("  a\n\n  b");
    expect(OPS["strip-list-markers"].fn("1. a\n- [x] b\n  • c", {}, "en")).toBe("a\nb\n  c");
  });
});

describe("youtube chapters", () => {
  it("fixes and validates", () => {
    const out = OPS["youtube-chapters"].fn("Giriş\n1:20 Kurulum\n5:02 Ayar\n5:08 İpucu", { fix: true }, "tr");
    expect(out.startsWith("00:00 Giriş\n01:20 Kurulum\n05:02 Ayar\n05:08 İpucu")).toBe(true);
    expect(out).toContain("10 saniyeden kısa");
    expect(OPS["youtube-chapters"].fn("0:00 A\n1:00 B\n2:00 C", { fix: true }, "en")).toContain("✓");
  });
});

describe("emoji and arrays", () => {
  it("works", () => {
    expect(OPS["remove-emoji"].fn("Hi 👋🏽 there 👨‍👩‍👧 🇹🇷!", { symbols: false }, "en")).toBe("Hi there !");
    expect(OPS["extract-emoji"].fn("a🎉b🎉👍🏽", { count: true }, "en")).toBe("🎉\t2\n👍🏽\t1");
    expect(OPS["lines-to-array"].fn("a\n42\nit's", { lang: "json", numbers: true, multi: false }, "en")).toBe('["a", 42, "it\'s"]');
    expect(OPS["lines-to-array"].fn("a\nit's", { lang: "sql", numbers: true, multi: false }, "en")).toBe("IN ('a', 'it''s')");
  });
});
