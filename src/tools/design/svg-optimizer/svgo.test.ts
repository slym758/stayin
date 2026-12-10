import { describe, expect, it } from "vitest";
import { optimizeSvg, SVG_DEFAULTS } from "./svgo";

const SRC = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generator: Editor 1.0 -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="24" height="24" viewBox="0 0 24 24" inkscape:version="1.2">
  <title>icon</title>
  <metadata><rdf:RDF/></metadata>
  <g id="Layer_1">
    <path d="M 1.23456 2.34567 L 10.00001 20.5" fill="#ff5b1f"/>
  </g>
  <g></g>
</svg>`;

describe("svg optimizer", () => {
  it("strips editor cruft and rounds numbers", () => {
    const out = optimizeSvg(SRC);
    expect(out).toBe('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g><path d="M 1.23 2.35 L 10 20.5" fill="#ff5b1f"/></g></svg>');
  });
  it("can drop width and height", () => {
    expect(optimizeSvg(SRC, { ...SVG_DEFAULTS, removeDims: true })).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 24 24">/);
  });
  it("rejects non-svg", () => {
    expect(() => optimizeSvg("<div/>")).toThrow("NOT_SVG");
  });
});
