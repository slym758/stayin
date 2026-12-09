import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { csvToJson, jsonToCsv } from "./csv";

export type Direction = "csv-json" | "json-csv";

export function convert(text: string, o: { direction: Direction; header: boolean; types: boolean }): string {
  return o.direction === "csv-json" ? JSON.stringify(csvToJson(text, o), null, 2) : jsonToCsv(text);
}

export default defineRun<{ direction: Direction; header: boolean; types: boolean }>({
  defaults: { direction: "csv-json", header: true, types: true },
  async run(files, o) {
    return Promise.all(
      files.map(async (f) => {
        const direction: Direction = f.type === "application/json" || f.name.endsWith(".json") ? "json-csv" : o.direction;
        const type = direction === "csv-json" ? "application/json" : "text/csv";
        return new File([convert(await f.text(), { ...o, direction })], renameFor(f.name, type), { type });
      }),
    );
  },
});
