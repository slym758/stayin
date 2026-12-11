import { describe, expect, it } from "vitest";
import { OPS } from "./dev";
import { defaults, type Op } from "./types";
import { base32Decode, base32Encode, cleanUrls, fromMorse, toMorse } from "./dev";

const run = (id: keyof typeof OPS, t: string, p = {}) => (OPS[id] as Op).fn(t, { ...defaults(OPS[id] as Op), ...p }, "en");

describe("developer ops", () => {
  it("hex and binary round-trip UTF-8", () => {
    expect(run("hex-encoder", "Aç")).toBe("41 c3 a7");
    expect(run("hex-decoder", "41c3a7")).toBe("Aç");
    expect(run("binary-converter", "A")).toBe("01000001");
    expect(run("binary-converter", "01000001 01000010", { mode: "decode" })).toBe("AB");
    expect(run("octal-converter", "101", { mode: "decode" })).toBe("A");
  });
  it("base32 matches RFC 4648", () => {
    expect(base32Encode(new TextEncoder().encode("foobar"))).toBe("MZXW6YTBOI======");
    expect(new TextDecoder().decode(base32Decode("MZXW6YTBOI"))).toBe("foobar");
  });
  it("morse both ways", () => {
    expect(toMorse("SOS hi")).toBe("... --- ... / .... ..");
    expect(fromMorse("... --- ... / .... ..")).toBe("SOS HI");
  });
  it("unicode escapes", () => {
    expect(run("unicode-converter", "é🙂")).toBe("\\u00E9\\uD83D\\uDE42");
    expect(run("unicode-converter", "\\u00E9\\uD83D\\uDE42 \\u{1F600}", { mode: "decode" })).toBe("é🙂 😀");
    expect(run("code-point-converter", "A")).toBe("U+0041");
  });
  it("rot13 and html entities", () => {
    expect(run("rot13", "Hello")).toBe("Uryyb");
    expect(run("html-entities", "<a & 'b'>")).toBe("&lt;a &amp; &#39;b&#39;&gt;");
    expect(run("html-decode", "&lt;&#x41;&amp;&euro;")).toBe("<A&€");
  });
  it("cleans tracking params", () => {
    expect(cleanUrls("x https://a.com/p?id=1&utm_source=x&fbclid=y z", false)).toBe("x https://a.com/p?id=1 z");
    expect(cleanUrls("https://a.com/?utm_source=x", true)).toBe("https://a.com/");
  });
  it("regex helpers", () => {
    expect(run("regex-escape", "a.b*")).toBe("a\\.b\\*");
    expect(run("regex-match-extractor", "2026-01-02 x 2025-12-31", { group: 1 })).toBe("2026\n2025");
    expect(run("sql-in-clause", "1\n2\nab\n1")).toBe("id IN (1, 2, 'ab')");
  });
  it("parses URLs, user agents, semver and GitHub links", () => {
    expect(run("url-parser", "https://a.com:81/x?y=1")).toContain("y = 1");
    expect(run("user-agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36")).toContain("Chrome 124.0.0.0");
    expect(run("semver-parser", "1.2.3-rc.1")).toContain("pre-release rc.1");
    expect(run("github-url-parser", "git@github.com:o/r.git")).toContain("https://github.com/o/r.git");
    expect(run("git-branch-name", "Fix the Çay bug!")).toBe("feature/PROJ-142-fix-the-cay-bug");
  });
});

describe("validators", () => {
  it("checks IBAN, TC kimlik and Luhn", () => {
    expect(run("iban-validator", "TR33 0006 1005 1978 6457 8413 26").startsWith("✓ TR33 0006")).toBe(true);
    expect(run("iban-validator", "TR330006100519786457841327")).toContain("✗");
    expect(run("iban-validator", "GB82WEST12345698765432")).toContain("✓");
    expect(run("tc-kimlik-validator", "10000000146")).toBe("✓ 10000000146");
    expect(run("tc-kimlik-validator", "10000000147")).toContain("✗");
    expect(run("luhn-validator", "4111 1111 1111 1111")).toBe("✓ 4111 1111 1111 1111 — Visa");
    expect(run("luhn-validator", "4111111111111112")).toContain("✗");
  });
});

describe("markdown and escaping", () => {
  it("converts markdown", () => {
    expect(run("markdown-to-html", "# T\n\nA **b** `<c>` [l](https://x.y)")).toBe('<h1>T</h1>\n<p>A <strong>b</strong> <code>&lt;c&gt;</code> <a href="https://x.y">l</a></p>');
    expect(run("markdown-to-html", "- a\n- [x] b\n\n1. c")).toBe('<ul>\n<li>a</li>\n<li><input type="checkbox" disabled checked> b</li>\n</ul>\n<ol>\n<li>c</li>\n</ol>');
    expect(run("markdown-to-html", "[x](javascript:alert(1))")).not.toContain("javascript:");
    expect(run("markdown-to-html", "<script>x</script>")).toBe("<p>&lt;script&gt;x&lt;/script&gt;</p>");
    expect(run("markdown-to-html", "| a | b |\n|---|---|\n| 1 | 2 |")).toContain("<td>1</td><td>2</td>");
  });
  it("escapes and normalises", () => {
    expect(run("string-escape", `a"b\n`, { lang: "js" })).toBe('a\\"b\\n');
    expect(run("string-escape", "it's", { lang: "shell" })).toBe(`'it'\\''s'`);
    expect(run("string-escape", "it's", { lang: "sql" })).toBe("it''s");
    expect(run("line-endings", "\uFEFFa\r\nb\rc", { to: "crlf" })).toBe("a\r\nb\r\nc\r\n");
    expect(run("tabs-spaces", "a\tb\n\tc", { to: "spaces", size: 4 })).toBe("a   b\n    c");
    expect(run("tabs-spaces", "      x", { to: "tabs", size: 4 })).toBe("\t  x");
  });
});

describe("number formatting", async () => {
  const { parseLooseNumber } = await import("./dev");
  it("parses loose numbers", () => {
    expect(parseLooseNumber("1.234.567,89")).toBe(1234567.89);
    expect(parseLooseNumber("1,234,567.89")).toBe(1234567.89);
    expect(parseLooseNumber("1.000")).toBe(1000);
    expect(parseLooseNumber("0,5")).toBe(0.5);
    expect(parseLooseNumber("abc")).toBeNull();
  });
  it("formats", () => {
    expect(run("number-formatter", "1234567.891", { style: "tr", dec: 2 })).toBe("1.234.567,89");
    expect(run("number-formatter", "1234567.891", { style: "en", dec: 0 })).toBe("1,234,568");
    expect(run("number-formatter", "1.5", { style: "plain", dec: 3 })).toBe("1.500");
  });
});

describe("classic ciphers", () => {
  it("round-trips", () => {
    expect(run("caesar-cipher", "Abc xyz!", { mode: "encode", shift: 3, alpha: "en" })).toBe("Def abc!");
    expect(run("caesar-cipher", "Def abc!", { mode: "decode", shift: 3, alpha: "en" })).toBe("Abc xyz!");
    expect(run("caesar-cipher", "Çay", { mode: "encode", shift: 1, alpha: "tr" })).toBe("Dbz");
    expect(run("vigenere-cipher", "ATTACKATDAWN", { mode: "encode", key: "LEMON", alpha: "en" })).toBe("LXFOPVEFRNHR");
    expect(run("vigenere-cipher", "LXFOPVEFRNHR", { mode: "decode", key: "LEMON", alpha: "en" })).toBe("ATTACKATDAWN");
    expect(run("atbash-cipher", "Abc", { alpha: "en" })).toBe("Zyx");
  });
});
