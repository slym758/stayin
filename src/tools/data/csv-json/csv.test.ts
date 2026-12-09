import { expect, it } from "vitest";
import { csvToJson, jsonToCsv, parseCsv, sniffDelimiter } from "./csv";

it("parses quotes, escaped quotes and embedded newlines", () => {
  expect(parseCsv('a,"b ""x""",c\n1,"two\nlines",3\n')).toEqual([["a", 'b "x"', "c"], ["1", "two\nlines", "3"]]);
});

it("sniffs Excel-style semicolons and converts types", () => {
  const csv = "ad;yaş;aktif\nAyşe;34;true\nMert;007;false";
  expect(sniffDelimiter(csv)).toBe(";");
  expect(csvToJson(csv, { header: true, types: true })).toEqual([{ ad: "Ayşe", yaş: 34, aktif: true }, { ad: "Mert", yaş: "007", aktif: false }]);
});

it("round-trips JSON objects to CSV", () => {
  const csv = jsonToCsv('[{"a":1,"b":"x,y"},{"a":2,"c":"q\\"t"}]');
  expect(csv).toBe('a,b,c\n1,"x,y",\n2,,"q""t"');
  expect(csvToJson(csv, { header: true, types: true })).toEqual([{ a: 1, b: "x,y", c: null }, { a: 2, b: null, c: 'q"t' }]);
});
