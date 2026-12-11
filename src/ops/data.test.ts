import { describe, expect, it } from "vitest";
import { OPS, flatten, jsonPath, jsonSchema, jsonToTs, unflatten } from "./data";
import { defaults, type Op } from "./types";

const run = (id: keyof typeof OPS, t: string, p = {}) => (OPS[id] as Op).fn(t, { ...defaults(OPS[id] as Op), ...p }, "en");

describe("data ops", () => {
  it("flattens and unflattens", () => {
    const f = flatten({ a: { b: 1, c: [2, 3] } });
    expect(f).toEqual({ "a.b": 1, "a.c.0": 2, "a.c.1": 3 });
    expect(unflatten(f)).toEqual({ a: { b: 1, c: [2, 3] } });
    expect(unflatten({ "x[0].y": 1 })).toEqual({ x: [{ y: 1 }] });
  });
  it("queries JSONPath", () => {
    const d = { s: { b: [{ t: "A", p: 5 }, { t: "B", p: 20 }] } };
    expect(jsonPath(d, "$.s.b[*].t")).toEqual(["A", "B"]);
    expect(jsonPath(d, "$..t")).toEqual(["A", "B"]);
    expect(jsonPath(d, "$.s.b[?(@.p > 10)].t")).toEqual(["B"]);
    expect(jsonPath(d, "$.s.b[-1:]")).toEqual([{ t: "B", p: 20 }]);
  });
  it("infers types and schema", () => {
    const ts = jsonToTs([{ id: 1, tags: ["a"] }, { id: 2, name: "x", tags: [] }], "User");
    expect(ts).toContain("export interface UserItem {");
    expect(ts).toContain("name?: string;");
    expect(jsonSchema({ a: 1, e: "x@y.co" })).toMatchObject({ type: "object", properties: { a: { type: "integer" }, e: { format: "email" } }, required: ["a", "e"] });
  });
  it("reports JSON errors with a position", () => {
    expect(() => run("json-validator", '{"a":1,}')).toThrow(/Line 1/);
    expect(run("json-validator", '{"a":[1]}')).toContain("✓");
  });
  it("converts CSV", () => {
    expect(run("csv-to-tsv", 'a,"b,c"\n1,2')).toBe("a\tb,c\n1\t2");
    expect(run("tsv-to-csv", "a\tb,c\n1\t2")).toBe('a,"b,c"\n1,2');
    expect(run("csv-delimiter-converter", "a,b\n1,2")).toBe("a;b\n1;2");
    expect(run("csv-to-sql", "n,v\nx,1", { create: false })).toBe(`INSERT INTO "kayitlar" ("n", "v") VALUES\n  ('x', 1);`);
    expect(run("csv-duplicates", "a\nx\nX \ny")).toBe("a\nx\ny");
    expect(run("csv-split-column", "id,name\n1,Ada Love", { column: "name" })).toBe("id,name_1,name_2\n1,Ada,Love");
    expect(run("csv-merge-columns", "a,b,c\n1,2,3", { columns: "a,b", name: "ab", sep: "-" })).toBe("ab,c\n1-2,3");
    expect(run("csv-validator", "a,b\n1")).toContain("Row 2");
  });
});
describe("json error position", () => {
  it("finds the trailing comma", () => {
    expect(() => OPS["json-validator"].fn('{\n  "a": [1,]\n}', {}, "en")).toThrow(/Line 2, column 11/);
  });
});
import { OPS as Y } from "./yaml";
import { OPS as S } from "./sql";
describe("yaml and sql", () => {
  it("converts YAML both ways and reports errors", () => {
    expect((Y["yaml-json"] as Op).fn("a: 1\nb: [x, y]", { mode: "y2j", indent: "2" }, "en")).toBe('{\n  "a": 1,\n  "b": [\n    "x",\n    "y"\n  ]\n}');
    expect((Y["yaml-json"] as Op).fn('{"a":1}', { mode: "j2y", indent: "2" }, "en")).toBe("a: 1\n");
    expect(() => (Y["yaml-formatter"] as Op).fn("a: [1, 2", { mode: "yaml", indent: "2", sort: false }, "en")).toThrow(/Line/);
  });
  it("formats SQL", () => {
    expect((S["sql-formatter"] as Op).fn("select a from t where b=1", { language: "sql", case: "upper", indent: "2" }, "en")).toBe("SELECT\n  a\nFROM\n  t\nWHERE\n  b = 1");
  });
});

describe("markdown, xml and env conversions", () => {
  it("converts", () => {
    expect(run("csv-to-markdown", "a,b\nx,1\ny,2")).toBe("| a | b |\n| --- | ---: |\n| x | 1 |\n| y | 2 |");
    expect(run("markdown-table-to-csv", "| a | b |\n|---|---|\n| x | 1, 2 |")).toBe('a,b\nx,"1, 2"');
    expect(run("json-to-xml", '{"a":[1,2],"b":{"c":"<x>"}}')).toBe('<?xml version="1.0" encoding="UTF-8"?>\n<root>\n  <a>1</a>\n  <a>2</a>\n  <b>\n    <c>&lt;x&gt;</c>\n  </b>\n</root>');
    expect(JSON.parse(run("env-to-json", 'export A=1\nB="x y" \nC=z # yorum\n# D=4'))).toEqual({ A: "1", B: "x y", C: "z" });
    expect(run("json-to-env", '{"db":{"host":"h"},"appName":"a b"}')).toBe('DB_HOST=h\nAPP_NAME="a b"');
  });
});

describe("csv reshaping", () => {
  it("transposes, sorts and selects", () => {
    expect(run("csv-transpose", "a,b\n1,2\n3,4")).toBe("a,1,3\nb,2,4");
    expect(run("csv-sort", "n,v\nx,10\ny,9\nz,", { column: "v" })).toBe("n,v\ny,9\nx,10\nz,");
    expect((OPS["csv-sort"] as Op).fn("n\nÇ\nc\nb", { column: "1", order: "asc", type: "auto" }, "tr")).toBe("n\nb\nc\nÇ");
    expect(run("csv-select-columns", "a,b,c\n1,2,3", { cols: "c, A" })).toBe("c,a\n3,1");
    expect(run("csv-select-columns", "a,b,c\n1,2,3", { cols: "2", drop: true })).toBe("a,c\n1,3");
  });
});

describe("jsonl", () => {
  it("converts both ways", () => {
    expect(JSON.parse(run("jsonl-to-json", '{"a":1}\n\n{"a":2}'))).toEqual([{ a: 1 }, { a: 2 }]);
    expect(() => run("jsonl-to-json", '{"a":1}\n{bad}')).toThrow("Line 2");
    expect(run("json-to-jsonl", '[{"a":1},{"b":[2]}]')).toBe('{"a":1}\n{"b":[2]}');
  });
});
