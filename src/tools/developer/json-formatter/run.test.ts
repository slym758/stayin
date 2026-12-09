import { describe, expect, it } from "vitest";
import mod, { formatJson } from "./run";

describe("formatJson", () => {
  it("pretty-prints, minifies and sorts keys", () => {
    expect(formatJson('{"b":1,"a":[1,2]}', 0, false)).toBe('{"b":1,"a":[1,2]}');
    expect(formatJson('{"b":1,"a":{"d":1,"c":2}}', 0, true)).toBe('{"a":{"c":2,"d":1},"b":1}');
    expect(formatJson('{"a":1}', 2, false)).toBe('{\n  "a": 1\n}');
    expect(formatJson('{"a":1}', "tab", false)).toBe('{\n\t"a": 1\n}');
  });
  it("throws on invalid JSON", () => {
    expect(() => formatJson("{a:1}", 2, false)).toThrow();
  });
});

describe("json-formatter run", () => {
  it("turns files into formatted .json files", async () => {
    const [out] = await mod.run([new File(['{"x":1}'], "data.txt", { type: "text/plain" })], mod.defaults);
    expect(out.name).toBe("data.json");
    expect(out.type).toBe("application/json");
    expect(await out.text()).toBe('{\n  "x": 1\n}');
  });
});
