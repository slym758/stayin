import { parseAllDocuments, stringify } from "yaml";
import { parseJson } from "./data";
import type { Op } from "./types";

const L = (tr: string, en: string) => ({ tr, en });
const INDENT = { key: "indent", kind: "choice" as const, label: L("Girinti", "Indent"), default: "2", options: [{ value: "2", label: "2" }, { value: "4", label: "4" }] };
const YAML_SAMPLE = L("uygulama:\n  ad: Stayin\n  sürüm: 1.4\n  özellikler:\n    - çevrimdışı\n    - gizlilik\nsunucu:\n  port: 8080\n  debug: false # yalnızca geliştirmede true\n", "app:\n  name: Stayin\n  version: 1.4\n  features:\n    - offline\n    - privacy\nserver:\n  port: 8080\n  debug: false # true only in development\n");

/** Parse YAML, turning the library's error into "line, column: reason". */
export function readYaml(text: string, locale: string): unknown {
  const docs = parseAllDocuments(text, { prettyErrors: true });
  const list = Array.isArray(docs) ? docs : [docs];
  for (const d of list) {
    const e = d.errors[0];
    if (e) {
      const at = e.linePos?.[0];
      throw new Error(`${at ? `${locale === "tr" ? "Satır" : "Line"} ${at.line}, ${locale === "tr" ? "sütun" : "column"} ${at.col}: ` : ""}${e.message.split("\n")[0].replace(/ at line \d+, column \d+:?$/, "")}`);
    }
  }
  return list.length > 1 ? list.map((d) => d.toJS()) : list[0]?.toJS();
}

export const OPS = {
  "yaml-json": {
    params: [
      { key: "mode", kind: "choice", label: L("Yön", "Direction"), default: "y2j", options: [{ value: "y2j", label: "YAML → JSON" }, { value: "j2y", label: "JSON → YAML" }] },
      INDENT,
    ],
    sample: YAML_SAMPLE,
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const n = Number(p.indent) || 2;
      return p.mode === "j2y" ? stringify(parseJson(t, l), { indent: n, lineWidth: 0 }) : JSON.stringify(readYaml(t, l), null, n);
    },
  },
  "yaml-formatter": {
    params: [
      { key: "mode", kind: "choice", label: L("Çıktı", "Output"), default: "yaml", options: [{ value: "yaml", label: L("Düzenlenmiş YAML", "Formatted YAML") }, { value: "json", label: "JSON" }] },
      INDENT,
      { key: "sort", kind: "toggle", label: L("Anahtarları sırala", "Sort keys"), default: false },
    ],
    sample: L("uygulama:\n    ad:   Stayin\n    özellikler: [çevrimdışı,   gizlilik]\nsunucu: {port: 8080, debug: false}\n", "app:\n    name:   Stayin\n    features: [offline,   privacy]\nserver: {port: 8080, debug: false}\n"),
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const v = readYaml(t, l);
      const n = Number(p.indent) || 2;
      if (p.mode === "json") return JSON.stringify(v, null, n);
      return stringify(v, { indent: n, lineWidth: 0, sortMapEntries: p.sort === true });
    },
  },
} satisfies Record<string, Op>;

