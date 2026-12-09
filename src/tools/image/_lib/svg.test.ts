import { expect, it } from "vitest";
import { svgSize, withSize } from "./svg";

it("reads the size from attributes or the viewBox", () => {
  expect(svgSize('<svg width="24" height="12"></svg>')).toEqual({ width: 24, height: 12 });
  expect(svgSize('<svg viewBox="0 0 100 50"></svg>')).toEqual({ width: 100, height: 50 });
  expect(svgSize('<svg width="200" viewBox="0 0 100 50"></svg>')).toEqual({ width: 200, height: 100 });
  expect(svgSize('<svg width="100%"></svg>')).toEqual({ width: 300, height: 150 });
});

it("sets an explicit size on the root", () => {
  expect(withSize('<svg width="1" viewBox="0 0 4 4"><g/></svg>', 8, 8)).toBe('<svg viewBox="0 0 4 4" width="8" height="8"><g/></svg>');
});
