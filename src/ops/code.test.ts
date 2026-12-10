import { describe, expect, it } from "vitest";
import { checkXml, formatCss, formatMarkup, minifyCss, minifyMarkup, minifySql } from "./code";

describe("code formatters", () => {
  it("minifies and formats CSS without touching strings", () => {
    expect(minifyCss('.a {\n  color : red ; /* x */\n  margin: 0px;\n  content: "a  b";\n}')).toBe('.a{color:red;margin:0;content:"a  b"}');
    expect(formatCss(".a{color:red;margin:0}.b,.c{x:y}", "  ")).toBe(".a {\n  color: red;\n  margin: 0;\n}\n\n.b, .c {\n  x: y;\n}\n");
  });
  it("formats and minifies markup", () => {
    expect(formatMarkup("<div><p>Hi</p><br></div>", "  ")).toBe("<div>\n  <p>Hi</p>\n  <br>\n</div>\n");
    expect(minifyMarkup("<!-- c -->\n<div>\n  <p> a   b </p>\n</div>")).toBe("<div><p> a b </p></div>");
    expect(minifyMarkup("<pre>  x\n  y</pre>")).toBe("<pre>x\n  y</pre>");
  });
  it("validates XML", () => {
    expect(checkXml("<a><b x=\"1\"/></a>", "en")).toContain("✓");
    expect(checkXml("<a><b></a>", "en")).toContain("closed by");
    expect(checkXml("<a x=1></a>", "en")).toContain("Unquoted");
    expect(checkXml("<a/><b/>", "en")).toContain("root");
    expect(checkXml("<a>&</a>", "en")).toContain("&amp;");
  });
  it("minifies SQL keeping literals", () => {
    expect(minifySql("SELECT a ,  b -- c\nFROM t WHERE x = 'a  b'")).toBe("SELECT a,b FROM t WHERE x='a  b'");
  });
});
describe("inline html", () => {
  it("keeps inline elements on the text line", () => {
    expect(formatMarkup("<div><p>A <b>bold</b> word.</p></div>", "  ")).toBe("<div>\n  <p>A <b>bold</b> word.</p>\n</div>\n");
  });
});
