import { jsonToCsv, parseCsv, sniffDelimiter } from "@/tools/data/csv-json/csv";
import { formatJson } from "@/tools/developer/json-formatter/run";
import type { Op, Values } from "./types";

const L = (tr: string, en: string) => ({ tr, en });
const b = (p: Values, k: string) => p[k] === true;
type J = null | boolean | number | string | J[] | { [k: string]: J };

/* ---------- JSON helpers ---------- */

/** Index of the first syntax error (a small strict scanner, used when the engine gives no position). */
export function jsonErrorAt(t: string): number {
  let i = 0;
  const ws = () => { while (/\s/.test(t[i] ?? "")) i++; };
  const fail = (): never => { throw i; };
  const str = () => { i++; while (i < t.length && t[i] !== '"') { if (t[i] === "\\") i++; else if (t[i] < " ") fail(); i++; } if (t[i] !== '"') fail(); i++; };
  const val = (): void => {
    ws();
    const c = t[i];
    if (c === "{") { i++; ws(); if (t[i] === "}") { i++; return; } for (;;) { ws(); if (t[i] !== '"') fail(); str(); ws(); if (t[i] !== ":") fail(); i++; val(); ws(); if (t[i] === ",") { i++; continue; } if (t[i] === "}") { i++; return; } fail(); } }
    if (c === "[") { i++; ws(); if (t[i] === "]") { i++; return; } for (;;) { val(); ws(); if (t[i] === ",") { i++; continue; } if (t[i] === "]") { i++; return; } fail(); } }
    if (c === '"') return str();
    const m = t.slice(i).match(/^(?:-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)/);
    if (!m) fail();
    i += m![0].length;
  };
  try { val(); ws(); if (i < t.length) fail(); return -1; } catch (e) { return typeof e === "number" ? e : -1; }
}

/** JSON.parse with a message that points at line and column. */
export function parseJson(text: string, locale = "en"): J {
  try {
    return JSON.parse(text) as J;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const at = Number(msg.match(/position (\d+)/)?.[1] ?? NaN);
    const pos = Number.isFinite(at) ? at : jsonErrorAt(text);
    if (pos >= 0) {
      const before = text.slice(0, pos);
      const line = before.split("\n").length, col = pos - before.lastIndexOf("\n");
      throw new Error(`${locale === "tr" ? "Satır" : "Line"} ${line}, ${locale === "tr" ? "sütun" : "column"} ${col}: ${msg.replace(/ in JSON at position \d+.*$/, "").replace(/,\s*(?:\.\.\.)?"[\s\S]*$/, "")}`);
    }
    throw new Error(msg);
  }
}

export function flatten(v: J, sep = ".", prefix = "", out: Record<string, J> = {}, arrays = "index"): Record<string, J> {
  if (v && typeof v === "object" && !(Array.isArray(v) && arrays === "keep")) {
    const entries = Array.isArray(v) ? v.map((x, i) => [String(i), x] as const) : Object.entries(v);
    if (!entries.length) out[prefix] = v;
    for (const [k, x] of entries) flatten(x, sep, arrays === "brackets" && Array.isArray(v) ? `${prefix}[${k}]` : prefix ? `${prefix}${sep}${k}` : k, out, arrays);
  } else out[prefix] = v;
  return out;
}
export function unflatten(o: Record<string, J>, sep = "."): J {
  const root: Record<string, J> = {};
  for (const [path, val] of Object.entries(o)) {
    const keys = path.replace(/\[(\d+)\]/g, `${sep}$1`).split(sep).filter((k) => k !== "");
    let cur: Record<string, J> | J[] = root;
    keys.forEach((k, i) => {
      const last = i === keys.length - 1;
      const c = cur as Record<string, J>;
      if (last) c[k] = val;
      else {
        if (c[k] === undefined || typeof c[k] !== "object" || c[k] === null) c[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
        cur = c[k] as Record<string, J>;
      }
    });
  }
  return root;
}

const pascal = (s: string) => s.replace(/[^A-Za-z0-9]+(.)?/g, (_, c: string) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toUpperCase()).replace(/^\d/, "_$&") || "Item";
const safeKey = (k: string) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
/** Interfaces from a sample; arrays of objects are merged and keys missing in some become optional. */
export function jsonToTs(v: J, root = "Root", useType = false): string {
  const decls: string[] = [];
  const seen = new Map<string, string>();
  const typeOf = (x: J, name: string): string => {
    if (x === null) return "null";
    if (Array.isArray(x)) {
      if (!x.length) return "unknown[]";
      const objs = x.filter((e) => e && typeof e === "object" && !Array.isArray(e)) as Record<string, J>[];
      const kinds = new Set(x.filter((e) => !(e && typeof e === "object" && !Array.isArray(e))).map((e) => typeOf(e, name)));
      if (objs.length) kinds.add(shape(objs, singular(name)));
      const u = [...kinds];
      return u.length === 1 ? `${u[0]}[]` : `(${u.join(" | ")})[]`;
    }
    if (typeof x === "object") return shape([x], name);
    return typeof x;
  };
  const singular = (n: string) => (n.endsWith("ies") ? n.slice(0, -3) + "y" : n.endsWith("s") && n.length > 3 ? n.slice(0, -1) : n + "Item");
  const shape = (objs: Record<string, J>[], name: string): string => {
    const keys = [...new Set(objs.flatMap(Object.keys))];
    const body = keys.map((k) => {
      const vals = objs.filter((o) => k in o).map((o) => o[k]);
      let types = [...new Set(vals.map((x) => typeOf(x, pascal(k))))];
      if (types.length > 1 && types.includes("unknown[]") && types.some((x) => x !== "unknown[]" && x.endsWith("[]"))) types = types.filter((x) => x !== "unknown[]");
      return `  ${safeKey(k)}${vals.length < objs.length ? "?" : ""}: ${types.join(" | ")};`;
    }).join("\n");
    const prior = seen.get(body);
    if (prior) return prior;
    let n = pascal(name), i = 2;
    while ([...seen.values()].includes(n)) n = `${pascal(name)}${i++}`;
    seen.set(body, n);
    decls.push(useType ? `export type ${n} = {\n${body}\n};` : `export interface ${n} {\n${body}\n}`);
    return n;
  };
  const top = typeOf(v, root);
  if (!(v && typeof v === "object" && !Array.isArray(v))) decls.push(`export type ${pascal(root)} = ${top};`);
  return decls.reverse().join("\n\n");
}

/** Draft 2020-12 schema inferred from a sample. */
export function jsonSchema(v: J, required = true): Record<string, unknown> {
  const infer = (x: J): Record<string, unknown> => {
    if (x === null) return { type: "null" };
    if (Array.isArray(x)) {
      if (!x.length) return { type: "array" };
      const items = x.map(infer);
      const objs = x.filter((e) => e && typeof e === "object" && !Array.isArray(e)) as Record<string, J>[];
      if (objs.length === x.length) return { type: "array", items: merge(objs) };
      const uniq = [...new Map(items.map((i) => [JSON.stringify(i), i])).values()];
      return { type: "array", items: uniq.length === 1 ? uniq[0] : { anyOf: uniq } };
    }
    if (typeof x === "object") return merge([x]);
    if (typeof x === "number") return { type: Number.isInteger(x) ? "integer" : "number" };
    if (typeof x === "string") {
      const fmt = /^\d{4}-\d{2}-\d{2}T/.test(x) ? "date-time" : /^\d{4}-\d{2}-\d{2}$/.test(x) ? "date" : /^[^@\s]+@[^@\s]+\.\w+$/.test(x) ? "email" : /^https?:\/\//.test(x) ? "uri" : /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(x) ? "uuid" : "";
      return fmt ? { type: "string", format: fmt } : { type: "string" };
    }
    return { type: typeof x };
  };
  const merge = (objs: Record<string, J>[]): Record<string, unknown> => {
    const keys = [...new Set(objs.flatMap(Object.keys))];
    const props = Object.fromEntries(keys.map((k) => [k, infer(objs.find((o) => k in o)![k])]));
    const req = keys.filter((k) => objs.every((o) => k in o));
    return { type: "object", properties: props, ...(required && req.length ? { required: req } : {}) };
  };
  return { $schema: "https://json-schema.org/draft/2020-12/schema", ...infer(v) };
}

/** A practical JSONPath subset: $ . .. [n] [*] ['k'] [a,b] [s:e] [?(@.k op v)]. */
export function jsonPath(data: J, path: string): J[] {
  const p = path.trim();
  if (!p.startsWith("$")) throw new Error("JSONPath must start with $");
  const tokens = p.slice(1).replace(/\.\.(?=[^.[])/g, "...").match(/\.\.|\.[^.[\]]+|\[(?:'[^']*'|"[^"]*"|\?\([^)]*\)|[^\]])*\]|\.\*/g) ?? [];
  if (tokens.join("") !== p.slice(1).replace(/\.\.(?=[^.[])/g, "...")) throw new Error(`Cannot read "${p.slice(1).replace(tokens.join(""), "")}"`);
  const kids = (n: J): J[] => (n && typeof n === "object" ? (Array.isArray(n) ? n : Object.values(n)) : []);
  const all = (n: J): J[] => [n, ...kids(n).flatMap(all)];
  let cur: J[] = [data];
  let deep = false;
  for (const t of tokens) {
    if (t === "..") { deep = true; continue; }
    const pool = deep ? cur.flatMap(all) : cur;
    deep = false;
    const sel = t.startsWith(".") ? t.slice(1) : t.slice(1, -1).trim();
    const next: J[] = [];
    for (const n of pool) {
      if (sel === "*") next.push(...kids(n));
      else if (sel.startsWith("?(")) {
        const m = sel.match(/^\?\(@\.([\w$-]+)\s*(==|!=|<=|>=|<|>|=~)?\s*(.*)\)$/);
        if (!m) throw new Error(`Filter ${sel}`);
        const [, key, op, raw] = m;
        const want: J = raw ? (/^['"]/.test(raw) ? raw.slice(1, -1) : JSON.parse(raw)) : null;
        for (const c of kids(n)) {
          if (!c || typeof c !== "object" || Array.isArray(c)) continue;
          const v = (c as Record<string, J>)[key];
          const ok = !op ? v !== undefined : op === "==" ? v === want : op === "!=" ? v !== want : op === "<" ? (v as number) < (want as number) : op === ">" ? (v as number) > (want as number) : op === "<=" ? (v as number) <= (want as number) : op === ">=" ? (v as number) >= (want as number) : new RegExp(String(want).replace(/^\/|\/\w*$/g, "")).test(String(v));
          if (ok) next.push(c);
        }
      } else if (/^-?\d*:-?\d*$/.test(sel) && Array.isArray(n)) {
        const [s, e] = sel.split(":").map((x) => (x === "" ? undefined : Number(x)));
        next.push(...n.slice(s, e));
      } else {
        for (const part of sel.split(",").map((x) => x.trim().replace(/^['"]|['"]$/g, ""))) {
          if (Array.isArray(n) && /^-?\d+$/.test(part)) { const i = Number(part); const v = n[i < 0 ? n.length + i : i]; if (v !== undefined) next.push(v); }
          else if (n && typeof n === "object" && !Array.isArray(n) && part in n) next.push((n as Record<string, J>)[part]);
        }
      }
    }
    cur = next;
  }
  return cur;
}

/* ---------- CSV helpers ---------- */

const DELIMS = [{ value: ",", label: L("Virgül ,", "Comma ,") }, { value: ";", label: L("Noktalı virgül ;", "Semicolon ;") }, { value: "\t", label: L("Sekme", "Tab") }, { value: "|", label: "Pipe |" }];
const cell = (s: string, d: string, always = false) => (always || /["\r\n]/.test(s) || s.includes(d) || /^\s|\s$/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
export const writeCsv = (rows: string[][], d = ",", always = false, eol = "\n") => rows.map((r) => r.map((c) => cell(c, d, always)).join(d)).join(eol);
const readCsv = (t: string, d?: string) => parseCsv(t, d && d !== "auto" ? d : sniffDelimiter(t));

function sqlValue(v: unknown, dialect: string): string {
  if (v === null || v === undefined || v === "") return "NULL";
  if (typeof v === "boolean") return dialect === "sqlserver" || dialect === "sqlite" ? (v ? "1" : "0") : v ? "TRUE" : "FALSE";
  if (typeof v === "number") return String(v);
  if (typeof v === "object") return `'${JSON.stringify(v).replace(/'/g, "''")}'`;
  const s = String(v);
  if (/^-?\d+(\.\d+)?$/.test(s) && !/^-?0\d/.test(s)) return s;
  return `${dialect === "sqlserver" && /[^\x00-\x7f]/.test(s) ? "N" : ""}'${s.replace(/'/g, "''")}'`;
}
const qid = (s: string, dialect: string) => (dialect === "mysql" ? `\`${s.replace(/`/g, "``")}\`` : dialect === "sqlserver" ? `[${s.replace(/]/g, "]]")}]` : `"${s.replace(/"/g, '""')}"`);
function sqlType(vals: string[], dialect: string): string {
  const v = vals.filter((x) => x !== "");
  if (v.length && v.every((x) => /^-?\d+$/.test(x) && !/^-?0\d/.test(x))) return dialect === "sqlserver" ? "BIGINT" : "BIGINT";
  if (v.length && v.every((x) => /^-?\d+(\.\d+)?$/.test(x))) return dialect === "sqlite" ? "REAL" : "DECIMAL(18,6)";
  if (v.length && v.every((x) => /^(true|false)$/i.test(x))) return dialect === "sqlserver" ? "BIT" : "BOOLEAN";
  if (v.length && v.every((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))) return "DATE";
  const max = Math.max(1, ...v.map((x) => x.length));
  return dialect === "sqlite" ? "TEXT" : max > 255 ? (dialect === "sqlserver" ? "NVARCHAR(MAX)" : "TEXT") : `${dialect === "sqlserver" ? "NVARCHAR" : "VARCHAR"}(${Math.max(32, 2 ** Math.ceil(Math.log2(max)))})`;
}
export function rowsToSql(head: string[], rows: unknown[][], o: { table: string; dialect: string; create: boolean; batch: number; types?: string[] }): string {
  const t = qid(o.table || "data", o.dialect);
  const cols = head.map((h, i) => qid(h || `column${i + 1}`, o.dialect));
  const out: string[] = [];
  if (o.create) out.push(`CREATE TABLE ${t} (\n${cols.map((c, i) => `  ${c} ${o.types?.[i] ?? "TEXT"}`).join(",\n")}\n);\n`);
  const size = Math.max(1, o.batch || 1);
  for (let i = 0; i < rows.length; i += size) {
    const chunk = rows.slice(i, i + size).map((r) => `(${head.map((_, j) => sqlValue(r[j], o.dialect)).join(", ")})`);
    out.push(`INSERT INTO ${t} (${cols.join(", ")}) VALUES\n  ${chunk.join(",\n  ")};`);
  }
  return out.join("\n");
}
const SQLP = [
  { key: "table", kind: "text" as const, label: L("Tablo adı", "Table name"), default: "kayitlar", mono: true },
  { key: "dialect", kind: "choice" as const, label: L("Veritabanı", "Database"), default: "postgres", options: [{ value: "postgres", label: "PostgreSQL" }, { value: "mysql", label: "MySQL" }, { value: "sqlite", label: "SQLite" }, { value: "sqlserver", label: "SQL Server" }] },
  { key: "create", kind: "toggle" as const, label: L("CREATE TABLE ekle", "Add CREATE TABLE"), default: true },
  { key: "batch", kind: "number" as const, label: L("Komut başına satır", "Rows per INSERT"), default: 100, min: 1, max: 5000 },
];
/** Find a column by header name (case-insensitive) or 1-based number. */
const colIndex = (head: string[], want: string, l: string) => {
  const w = want.trim();
  const i = /^\d+$/.test(w) ? Number(w) - 1 : head.findIndex((h) => h.trim().toLocaleLowerCase(l) === w.toLocaleLowerCase(l));
  if (i < 0 || i >= head.length) throw new Error(l === "tr" ? `Sütun bulunamadı: ${w}` : `Column not found: ${w}`);
  return i;
};

const CSV_SAMPLE = L("ad,şehir,yaş,aktif\nAyşe Yılmaz,İstanbul,34,true\nMehmet Kaya,\"Ankara, Çankaya\",41,false\nZeynep Demir,İzmir,,true", "name,city,age,active\nAda Lovelace,London,36,true\nAlan Turing,\"Wilmslow, Cheshire\",41,false\nGrace Hopper,New York,,true");
const JSON_SAMPLE = L('{"kullanici":{"ad":"Ayşe","adres":{"sehir":"İzmir","posta":"35000"},"etiketler":["yeni","vip"]},"aktif":true}', '{"user":{"name":"Ada","address":{"city":"London","zip":"N1"},"tags":["new","vip"]},"active":true}');
const ARR_SAMPLE = L('[{"id":1,"ad":"Ayşe","e_posta":"ayse@ornek.com","puan":4.5,"etiketler":["vip"]},{"id":2,"ad":"Can","puan":3,"etiketler":[]}]', '[{"id":1,"name":"Ada","email":"ada@example.com","score":4.5,"tags":["vip"]},{"id":2,"name":"Alan","score":3,"tags":[]}]');

export const OPS = {
  "json-minifier": {
    sample: L('{\n  "ad": "Ayşe",\n  "yaş": 34,\n  "diller": [\n    "tr",\n    "en"\n  ]\n}', '{\n  "name": "Ada",\n  "age": 36,\n  "languages": [\n    "en",\n    "fr"\n  ]\n}'),
    fn: (t, _p, l) => (t.trim() ? JSON.stringify(parseJson(t, l)) : ""),
    out: { name: "data.min.json", type: "application/json" },
  },
  "json-sort-keys": {
    params: [{ key: "indent", kind: "choice", label: L("Girinti", "Indent"), default: "2", options: [{ value: "2", label: "2" }, { value: "4", label: "4" }, { value: "0", label: L("Tek satır", "One line") }] }],
    sample: L('{"zaman":"10:00","ad":"Ayşe","adres":{"sehir":"İzmir","cadde":"Kordon"},"id":7}', '{"time":"10:00","name":"Ada","address":{"zip":"N1","city":"London"},"id":7}'),
    fn: (t, p) => (t.trim() ? formatJson(t, Number(p.indent) as 0 | 2 | 4, true) : ""),
    out: { name: "sorted.json", type: "application/json" },
  },
  "json-flatten": {
    params: [
      { key: "sep", kind: "choice", label: L("Ayırıcı", "Separator"), default: ".", options: [{ value: ".", label: "a.b" }, { value: "_", label: "a_b" }, { value: "/", label: "a/b" }] },
      { key: "arrays", kind: "choice", label: L("Diziler", "Arrays"), default: "index", options: [{ value: "index", label: "a.0" }, { value: "brackets", label: "a[0]" }, { value: "keep", label: L("Olduğu gibi", "Keep as is") }] },
    ],
    sample: JSON_SAMPLE,
    fn: (t, p, l) => (t.trim() ? JSON.stringify(flatten(parseJson(t, l), String(p.sep), "", {}, String(p.arrays)), null, 2) : ""),
    out: { name: "flat.json", type: "application/json" },
  },
  "json-unflatten": {
    params: [{ key: "sep", kind: "choice", label: L("Ayırıcı", "Separator"), default: ".", options: [{ value: ".", label: "a.b" }, { value: "_", label: "a_b" }, { value: "/", label: "a/b" }] }],
    sample: L('{"kullanici.ad":"Ayşe","kullanici.adres.sehir":"İzmir","kullanici.etiketler[0]":"vip","aktif":true}', '{"user.name":"Ada","user.address.city":"London","user.tags[0]":"vip","active":true}'),
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const o = parseJson(t, l);
      if (!o || typeof o !== "object" || Array.isArray(o)) throw new Error(l === "tr" ? "Düz bir JSON nesnesi bekleniyor" : "Expected a flat JSON object");
      return JSON.stringify(unflatten(o, String(p.sep)), null, 2);
    },
    out: { name: "nested.json", type: "application/json" },
  },
  "json-escape": {
    params: [{ key: "quotes", kind: "toggle", label: L("Dış tırnakları ekle", "Wrap in quotes"), default: true }],
    sample: L('Satır 1\nO "harika" dedi\tve gitti \\ son', 'Line 1\nShe said "great"\tand left \\ end'),
    fn: (t, p) => { const s = JSON.stringify(t); return b(p, "quotes") ? s : s.slice(1, -1); },
  },
  "json-unescape": {
    sample: L('"Satır 1\\nO \\"harika\\" dedi\\tve gitti \\u00e7"', '"Line 1\\nShe said \\"great\\"\\tand left \\u00e9"'),
    fn: (t, _p, l) => {
      const s = t.trim();
      if (!s) return "";
      const v = parseJson(/^"[\s\S]*"$/.test(s) ? s : `"${s.replace(/(?<!\\)"/g, '\\"')}"`, l);
      return typeof v === "string" ? v : JSON.stringify(v);
    },
  },
  "json-validator": {
    sampleFails: true,
    sample: L('{\n  "ad": "Ayşe",\n  "yaş": 34,\n  "diller": ["tr", "en",]\n}', '{\n  "name": "Ada",\n  "age": 36,\n  "languages": ["en", "fr",]\n}'),
    fn: (t, _p, l) => {
      if (!t.trim()) return "";
      const v = parseJson(t, l);
      const kind = Array.isArray(v) ? (l === "tr" ? `dizi, ${v.length} öğe` : `array, ${v.length} items`) : v && typeof v === "object" ? (l === "tr" ? `nesne, ${Object.keys(v).length} anahtar` : `object, ${Object.keys(v).length} keys`) : typeof v;
      const depth = (x: J): number => (x && typeof x === "object" ? 1 + Math.max(0, ...(Array.isArray(x) ? x : Object.values(x)).map(depth)) : 0);
      return l === "tr" ? `✓ Geçerli JSON (${kind}, derinlik ${depth(v)})` : `✓ Valid JSON (${kind}, depth ${depth(v)})`;
    },
  },
  "json-path": {
    params: [{ key: "path", kind: "text", label: L("JSONPath ifadesi", "JSONPath expression"), default: "$.magaza.kitaplar[?(@.fiyat < 100)].ad", mono: true }],
    sample: L('{"magaza":{"kitaplar":[{"ad":"Tutunamayanlar","fiyat":180},{"ad":"Simyacı","fiyat":85},{"ad":"Şeker Portakalı","fiyat":60}],"bisiklet":{"renk":"kırmızı","fiyat":4500}}}', '{"magaza":{"kitaplar":[{"ad":"Dune","fiyat":180},{"ad":"Emma","fiyat":85},{"ad":"Ulysses","fiyat":60}],"bisiklet":{"renk":"red","fiyat":4500}}}'),
    fn: (t, p, l) => (t.trim() ? JSON.stringify(jsonPath(parseJson(t, l), String(p.path)), null, 2) : ""),
    out: { name: "result.json", type: "application/json" },
  },
  "json-to-typescript": {
    params: [
      { key: "root", kind: "text", label: L("Kök tip adı", "Root type name"), default: "Root", mono: true },
      { key: "type", kind: "toggle", label: L("interface yerine type", "type instead of interface"), default: false },
    ],
    sample: ARR_SAMPLE,
    fn: (t, p, l) => (t.trim() ? jsonToTs(parseJson(t, l), String(p.root) || "Root", b(p, "type")) : ""),
    out: { name: "types.ts", type: "text/plain" },
  },
  "json-schema": {
    params: [{ key: "required", kind: "toggle", label: L("Hep bulunan alanları zorunlu say", "Mark always-present keys required"), default: true }],
    sample: ARR_SAMPLE,
    fn: (t, p, l) => (t.trim() ? JSON.stringify(jsonSchema(parseJson(t, l), b(p, "required")), null, 2) : ""),
    out: { name: "schema.json", type: "application/json" },
  },
  "json-to-csv": {
    params: [{ key: "delimiter", kind: "choice", label: L("Ayırıcı", "Delimiter"), default: ",", options: DELIMS }, { key: "flat", kind: "toggle", label: L("İç içe nesneleri a.b sütunlarına aç", "Flatten nested objects into a.b columns"), default: true }],
    sample: ARR_SAMPLE,
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      let v = parseJson(t, l);
      if (b(p, "flat")) v = (Array.isArray(v) ? v : [v]).map((r) => (r && typeof r === "object" && !Array.isArray(r) ? flatten(r, ".", "", {}, "index") : r));
      return jsonToCsv(JSON.stringify(v), String(p.delimiter));
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-to-tsv": { sample: CSV_SAMPLE, fn: (t) => readCsv(t).map((r) => r.map((c) => c.replace(/[\t\r\n]+/g, " ")).join("\t")).join("\n"), out: { name: "data.tsv", type: "text/tab-separated-values" } },
  "tsv-to-csv": { sample: L("ad\tşehir\tnot\nAyşe\tİstanbul\t\"tırnaklı\" not\nCan\tAnkara, Çankaya\t", "name\tcity\tnote\nAda\tLondon\t\"quoted\" note\nAlan\tWilmslow, Cheshire\t"), fn: (t) => writeCsv(t.split(/\r?\n/).filter((l) => l !== "").map((l) => l.split("\t"))), out: { name: "data.csv", type: "text/csv" } },
  "csv-delimiter-converter": {
    params: [
      { key: "from", kind: "choice", label: L("Kaynak ayırıcı", "From"), default: "auto", options: [{ value: "auto", label: L("Otomatik", "Auto") }, ...DELIMS] },
      { key: "to", kind: "choice", label: L("Hedef ayırıcı", "To"), default: ";", options: DELIMS },
    ],
    sample: CSV_SAMPLE,
    fn: (t, p) => writeCsv(readCsv(t, String(p.from)), String(p.to)),
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-formatter": {
    params: [
      { key: "trim", kind: "toggle", label: L("Hücre boşluklarını kırp", "Trim cells"), default: true },
      { key: "quote", kind: "toggle", label: L("Her hücreyi tırnakla", "Quote every cell"), default: false },
      { key: "pad", kind: "toggle", label: L("Eksik hücreleri tamamla", "Pad short rows"), default: true },
      { key: "eol", kind: "choice", label: L("Satır sonu", "Line endings"), default: "\n", options: [{ value: "\n", label: "LF (Unix/Mac)" }, { value: "\r\n", label: "CRLF (Windows/Excel)" }] },
    ],
    sample: L(' ad , şehir ,yaş\n"Ayşe" ,İstanbul , 34\nCan,Ankara\n', ' name , city ,age\n"Ada" ,London , 36\nAlan,Wilmslow\n'),
    fn: (t, p) => {
      let rows = readCsv(t);
      if (b(p, "trim")) rows = rows.map((r) => r.map((c) => c.trim()));
      if (b(p, "pad")) { const w = Math.max(0, ...rows.map((r) => r.length)); rows = rows.map((r) => [...r, ...Array(w - r.length).fill("")]); }
      return writeCsv(rows, ",", b(p, "quote"), String(p.eol));
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-validator": {
    sample: L('ad,şehir,ad\nAyşe,İstanbul,x\nCan,"Ankara\nMehmet,İzmir,y,z', 'name,city,name\nAda,London,x\nAlan,"Wilmslow\nGrace,New York,y,z'),
    fn: (t, _p, l) => {
      if (!t.trim()) return "";
      const tr = l === "tr";
      const issues: string[] = [];
      const quotes = (t.match(/"/g) ?? []).length;
      if (quotes % 2) issues.push(tr ? "✗ Kapanmamış tırnak var: bir hücre dosya sonuna kadar uzuyor olabilir." : "✗ An unclosed quote: one cell may run to the end of the file.");
      const d = sniffDelimiter(t);
      const rows = parseCsv(t, d);
      const [head = [], ...body] = rows;
      const dups = head.filter((h, i) => head.indexOf(h) !== i);
      if (dups.length) issues.push(`✗ ${tr ? "Tekrarlanan başlık" : "Duplicate header"}: ${[...new Set(dups)].join(", ")}`);
      if (head.some((h) => !h.trim())) issues.push(tr ? "✗ Boş başlık hücresi var." : "✗ An empty header cell.");
      body.forEach((r, i) => { if (r.length !== head.length) issues.push(`✗ ${tr ? "Satır" : "Row"} ${i + 2}: ${r.length} ${tr ? "hücre, beklenen" : "cells, expected"} ${head.length}`); });
      const name = d === "\t" ? "Tab" : d;
      const summary = tr ? `Ayırıcı: ${name} · ${head.length} sütun · ${body.length} veri satırı` : `Delimiter: ${name} · ${head.length} columns · ${body.length} data rows`;
      return `${summary}\n\n${issues.length ? issues.slice(0, 200).join("\n") : tr ? "✓ Sorun bulunamadı." : "✓ No problems found."}`;
    },
  },
  "csv-to-sql": {
    params: SQLP,
    sample: CSV_SAMPLE,
    fn: (t, p) => {
      if (!t.trim()) return "";
      const [head = [], ...rows] = readCsv(t);
      const types = head.map((_, i) => sqlType(rows.map((r) => r[i] ?? ""), String(p.dialect)));
      return rowsToSql(head, rows, { table: String(p.table), dialect: String(p.dialect), create: b(p, "create"), batch: Number(p.batch), types });
    },
    out: { name: "insert.sql", type: "application/sql" },
  },
  "json-to-sql": {
    params: SQLP,
    sample: ARR_SAMPLE,
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const v = parseJson(t, l);
      const rows = (Array.isArray(v) ? v : [v]).filter((r) => r && typeof r === "object" && !Array.isArray(r)) as Record<string, J>[];
      const head = [...new Set(rows.flatMap(Object.keys))];
      const types = head.map((k) => sqlType(rows.map((r) => (r[k] === null || r[k] === undefined ? "" : typeof r[k] === "object" ? "x".repeat(300) : String(r[k]))), String(p.dialect)));
      return rowsToSql(head, rows.map((r) => head.map((k) => r[k])), { table: String(p.table), dialect: String(p.dialect), create: b(p, "create"), batch: Number(p.batch), types });
    },
    out: { name: "insert.sql", type: "application/sql" },
  },
  "csv-duplicates": {
    params: [{ key: "mode", kind: "choice", label: L("Çıktı", "Output"), default: "remove", options: [{ value: "remove", label: L("Tekrarsız CSV", "CSV without duplicates") }, { value: "report", label: L("Tekrar raporu", "Duplicate report") }] }, { key: "trim", kind: "toggle", label: L("Boşluk ve büyük/küçük harfi yok say", "Ignore spaces and case"), default: true }],
    sample: L("ad,şehir\nAyşe,İstanbul\nCan,Ankara\nayşe , istanbul\nCan,Ankara", "name,city\nAda,London\nAlan,Wilmslow\nada , london\nAlan,Wilmslow"),
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const d = sniffDelimiter(t);
      const [head = [], ...rows] = parseCsv(t, d);
      const key = (r: string[]) => (b(p, "trim") ? r.map((c) => c.trim().toLocaleLowerCase(l)) : r).join("\u0001");
      const seen = new Map<string, number[]>();
      rows.forEach((r, i) => seen.set(key(r), [...(seen.get(key(r)) ?? []), i + 2]));
      if (p.mode === "report") {
        const dup = [...seen.values()].filter((v) => v.length > 1);
        const tr = l === "tr";
        return dup.length ? `${tr ? "Tekrar eden satır grubu" : "Duplicate groups"}: ${dup.length}, ${tr ? "fazladan satır" : "extra rows"}: ${dup.reduce((s, v) => s + v.length - 1, 0)}\n\n${dup.map((v) => `${tr ? "Satırlar" : "Rows"} ${v.join(", ")}: ${rows[v[0] - 2].join(d)}`).join("\n")}` : tr ? "✓ Tekrar eden satır yok." : "✓ No duplicate rows.";
      }
      const kept = rows.filter((r, i) => seen.get(key(r))![0] === i + 2);
      return writeCsv([head, ...kept], d);
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-split-column": {
    params: [
      { key: "column", kind: "text", label: L("Sütun (ad ya da numara)", "Column (name or number)"), default: "2", mono: true },
      { key: "sep", kind: "text", label: L("Bölme ayırıcısı", "Split on"), default: " ", mono: true },
      { key: "max", kind: "number", label: L("En fazla parça (0 = sınırsız)", "Max parts (0 = no limit)"), default: 2, min: 0, max: 50 },
    ],
    sample: L("id,ad soyad,şehir\n1,Ayşe Yılmaz,İzmir\n2,Mehmet Ali Kaya,Bursa", "id,full name,city\n1,Ada Lovelace,London\n2,Grace Brewster Hopper,New York"),
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const d = sniffDelimiter(t);
      const [head = [], ...rows] = parseCsv(t, d);
      const want = String(p.column).trim();
      const idx = /^\d+$/.test(want) ? Number(want) - 1 : head.indexOf(want);
      if (idx < 0 || idx >= head.length) throw new Error(l === "tr" ? `Sütun bulunamadı: ${want}` : `Column not found: ${want}`);
      const sep = String(p.sep) === "\\t" ? "\t" : String(p.sep) || " ";
      const max = Number(p.max) || Infinity;
      const split = (s: string) => { const parts = s.split(sep); return parts.length > max ? [...parts.slice(0, max - 1), parts.slice(max - 1).join(sep)] : parts; };
      const pieces = rows.map((r) => split(r[idx] ?? ""));
      const n = Math.max(1, ...pieces.map((x) => x.length));
      const newHead = Array.from({ length: n }, (_, i) => `${head[idx]}_${i + 1}`);
      return writeCsv([[...head.slice(0, idx), ...newHead, ...head.slice(idx + 1)], ...rows.map((r, i) => [...r.slice(0, idx), ...Array.from({ length: n }, (_, j) => pieces[i][j] ?? ""), ...r.slice(idx + 1)])], d);
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-merge-columns": {
    params: [
      { key: "columns", kind: "text", label: L("Birleşecek sütunlar (virgülle)", "Columns to join (comma separated)"), default: "ad,soyad", mono: true },
      { key: "sep", kind: "text", label: L("Araya koy", "Join with"), default: " ", mono: true },
      { key: "name", kind: "text", label: L("Yeni sütun adı", "New column name"), default: "ad_soyad", mono: true },
      { key: "keep", kind: "toggle", label: L("Eski sütunları koru", "Keep original columns"), default: false },
    ],
    sample: L("ad,soyad,şehir\nAyşe,Yılmaz,İzmir\nCan,Demir,Bursa", "ad,soyad,city\nAda,Lovelace,London\nAlan,Turing,Wilmslow"),
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const d = sniffDelimiter(t);
      const [head = [], ...rows] = parseCsv(t, d);
      const idx = String(p.columns).split(",").map((c) => c.trim()).filter(Boolean).map((c) => (/^\d+$/.test(c) ? Number(c) - 1 : head.indexOf(c)));
      if (!idx.length || idx.some((i) => i < 0 || i >= head.length)) throw new Error(l === "tr" ? "Sütun adlarını kontrol et" : "Check the column names");
      const sep = String(p.sep).replace(/\\t/g, "\t").replace(/\\n/g, "\n");
      const keepCol = (i: number) => b(p, "keep") || !idx.includes(i);
      const at = Math.min(...idx);
      const build = (r: string[], merged: string) => { const out: string[] = []; r.forEach((c, i) => { if (i === at) out.push(merged); if (keepCol(i)) out.push(c); }); return out; };
      return writeCsv([build(head, String(p.name) || "merged"), ...rows.map((r) => build(r, idx.map((i) => r[i] ?? "").filter((x) => x !== "").join(sep)))], d);
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-missing": {
    sample: L("ad,e_posta,telefon,şehir\nAyşe,ayse@ornek.com,,İzmir\nCan,,0532 000 00 00,\nZeynep,z@ornek.com,,Bursa", "name,email,phone,city\nAda,ada@example.com,,London\nAlan,,+44 20 0000,\nGrace,g@example.com,,New York"),
    fn: (t, _p, l) => {
      if (!t.trim()) return "";
      const tr = l === "tr";
      const [head = [], ...rows] = readCsv(t);
      const lines = head.map((h, i) => {
        const empty = rows.map((r, j) => ((r[i] ?? "").trim() === "" ? j + 2 : 0)).filter(Boolean);
        const pct = rows.length ? (empty.length / rows.length) * 100 : 0;
        const bar = "█".repeat(Math.round(pct / 5)).padEnd(20, "░");
        return `${(h || `#${i + 1}`).padEnd(18)} ${bar} ${pct.toFixed(0).padStart(3)}%  ${empty.length}/${rows.length}${empty.length && empty.length <= 12 ? `  (${tr ? "satır" : "rows"} ${empty.join(", ")})` : ""}`;
      });
      const total = rows.length * head.length;
      const miss = rows.reduce((s, r) => s + head.filter((_, i) => (r[i] ?? "").trim() === "").length, 0);
      return `${tr ? "Boş hücre" : "Empty cells"}: ${miss}/${total} (${total ? ((miss / total) * 100).toFixed(1) : 0}%) · ${tr ? "tamamen dolu satır" : "complete rows"}: ${rows.filter((r) => head.every((_, i) => (r[i] ?? "").trim() !== "")).length}\n\n${lines.join("\n")}`;
    },
  },
  "csv-to-markdown": {
    params: [{ key: "align", kind: "choice", label: L("Hizalama", "Alignment"), default: "auto", options: [{ value: "auto", label: L("Sayılar sağa", "Numbers right") }, { value: "left", label: L("Sola", "Left") }, { value: "center", label: L("Ortaya", "Center") }] }],
    sample: CSV_SAMPLE,
    fn: (t, p) => {
      const rows = readCsv(t).filter((r) => r.some((c) => c.trim()));
      if (!rows.length) return "";
      const w = Math.max(...rows.map((r) => r.length)), cell = (c = "") => c.replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");
      const body = rows.slice(1);
      const sep = Array.from({ length: w }, (_, i) => {
        if (p.align === "center") return ":---:";
        if (p.align === "left") return "---";
        const nums = body.map((r) => r[i] ?? "").filter((c) => c.trim());
        return nums.length && nums.every((c) => /^-?[\d.,]+%?$/.test(c.trim())) ? "---:" : "---";
      });
      const line = (r: string[]) => `| ${Array.from({ length: w }, (_, i) => cell(r[i])).join(" | ")} |`;
      return [line(rows[0]), `| ${sep.join(" | ")} |`, ...body.map(line)].join("\n");
    },
    out: { name: "table.md", type: "text/markdown" },
  },
  "markdown-table-to-csv": {
    params: [{ key: "delimiter", kind: "choice", label: L("Ayırıcı", "Delimiter"), default: ",", options: DELIMS }],
    sample: L("| ad | şehir |\n| --- | ---: |\n| Ayşe | İstanbul |\n| Mehmet | Ankara, Çankaya |", "| name | city |\n| --- | ---: |\n| Ada | London |\n| Alan | Wilmslow, Cheshire |"),
    fn: (t, p) => {
      const rows = t.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.startsWith("|") || l.includes("|"))
        .filter((l) => !/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(l))
        .map((l) => l.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|").replace(/<br\s*\/?>/gi, "\n")));
      return writeCsv(rows, String(p.delimiter));
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "json-to-xml": {
    params: [{ key: "root", kind: "text", label: L("Kök öge adı", "Root element"), default: "root", mono: true }, { key: "item", kind: "text", label: L("Dizi ögesi adı", "Array item name"), default: "item", mono: true }],
    sample: ARR_SAMPLE,
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const v = parseJson(t, l);
      const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const tag = (k: string) => { const x = k.replace(/[^\p{L}\p{N}_.-]/gu, "_"); return /^[\p{L}_]/u.test(x) ? x : `_${x}`; };
      const node = (k: string, x: unknown, ind: string): string => {
        if (Array.isArray(x)) return x.map((y) => node(k, y, ind)).join("\n");
        if (x === null || x === undefined) return `${ind}<${k}/>`;
        if (typeof x === "object") {
          const inner = Object.entries(x as Record<string, unknown>).map(([kk, vv]) => node(tag(kk), vv, ind + "  ")).join("\n");
          return inner ? `${ind}<${k}>\n${inner}\n${ind}</${k}>` : `${ind}<${k}/>`;
        }
        return `${ind}<${k}>${esc(String(x))}</${k}>`;
      };
      const root = tag(String(p.root) || "root"), item = tag(String(p.item) || "item");
      const inner = Array.isArray(v) ? v.map((y) => node(item, y, "  ")).join("\n") : v && typeof v === "object" ? Object.entries(v).map(([k, x]) => node(tag(k), x, "  ")).join("\n") : node(item, v, "  ");
      return `<?xml version="1.0" encoding="UTF-8"?>\n<${root}>\n${inner}\n</${root}>`;
    },
    out: { name: "data.xml", type: "application/xml" },
  },
  "env-to-json": {
    sample: L("# Veritabanı\nDB_HOST=localhost\nDB_PORT=5432\nAPP_NAME=\"Stayin Uygulaması\"\nexport DEBUG=true\nEMPTY=", "# Database\nDB_HOST=localhost\nDB_PORT=5432\nAPP_NAME=\"My App\"\nexport DEBUG=true\nEMPTY="),
    fn: (t) => {
      const out: Record<string, string> = {};
      for (const raw of t.split(/\r?\n/)) {
        const m = /^\s*(?:export\s+)?([A-Za-z_][\w.-]*)\s*=\s*(.*)?$/.exec(raw);
        if (!m) continue;
        let v = (m[2] ?? "").trim();
        const q = /^(["'`])([\s\S]*)\1$/.exec(v);
        if (q) v = q[1] === '"' ? q[2].replace(/\\n/g, "\n").replace(/\\"/g, '"') : q[2];
        else v = v.replace(/\s+#.*$/, "");
        out[m[1]] = v;
      }
      return JSON.stringify(out, null, 2);
    },
    out: { name: "env.json", type: "application/json" },
  },
  "json-to-env": {
    params: [{ key: "upper", kind: "toggle", label: L("Anahtarları BÜYÜK_HARF yap", "UPPER_CASE keys"), default: true }],
    sample: L('{\n  "db": { "host": "localhost", "port": 5432 },\n  "appName": "Stayin Uygulaması",\n  "debug": true\n}', '{\n  "db": { "host": "localhost", "port": 5432 },\n  "appName": "My App",\n  "debug": true\n}'),
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const v = parseJson(t, l);
      const flat = flatten((v && typeof v === "object" ? v : { value: v }) as Parameters<typeof flatten>[0], "_", "", {}, "index");
      return Object.entries(flat).map(([k, x]) => {
        let key = k.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[^\w]/g, "_");
        if (b(p, "upper")) key = key.toUpperCase();
        const s = x === null ? "" : String(x);
        return `${key}=${/[\s#"'$`\\]/.test(s) || s === "" ? JSON.stringify(s) : s}`;
      }).join("\n");
    },
    out: { name: ".env", type: "text/plain" },
  },
  "csv-transpose": {
    sample: L("ay,Ocak,Şubat,Mart\ngelir,120,135,150\ngider,80,90,95", "month,Jan,Feb,Mar\nrevenue,120,135,150\ncost,80,90,95"),
    fn: (t) => {
      if (!t.trim()) return "";
      const d = sniffDelimiter(t), rows = parseCsv(t, d), w = Math.max(...rows.map((r) => r.length));
      return writeCsv(Array.from({ length: w }, (_, c) => rows.map((r) => r[c] ?? "")), d);
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-sort": {
    params: [
      { key: "column", kind: "text", label: L("Sütun (ad ya da numara)", "Column (name or number)"), default: "3", mono: true },
      { key: "order", kind: "choice", label: L("Sıra", "Order"), default: "asc", options: [{ value: "asc", label: L("Artan", "Ascending") }, { value: "desc", label: L("Azalan", "Descending") }] },
      { key: "type", kind: "choice", label: L("Karşılaştırma", "Compare as"), default: "auto", options: [{ value: "auto", label: L("Otomatik", "Auto") }, { value: "text", label: L("Metin", "Text") }, { value: "number", label: L("Sayı", "Number") }, { value: "date", label: L("Tarih", "Date") }] },
    ],
    sample: CSV_SAMPLE,
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const d = sniffDelimiter(t);
      const [head = [], ...rows] = parseCsv(t, d);
      const idx = colIndex(head, String(p.column), l);
      const num = (s: string) => Number(s.replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."));
      const vals = rows.map((r) => (r[idx] ?? "").trim()).filter(Boolean);
      const type = p.type !== "auto" ? p.type : vals.length && vals.every((v) => !Number.isNaN(num(v))) ? "number" : vals.length && vals.every((v) => !Number.isNaN(Date.parse(v))) ? "date" : "text";
      const coll = new Intl.Collator(l, { numeric: true, sensitivity: "base" });
      const key = (s: string) => (type === "number" ? num(s) : type === "date" ? Date.parse(s) : s);
      const sorted = [...rows].sort((a, b) => {
        const x = (a[idx] ?? "").trim(), y = (b[idx] ?? "").trim();
        if (!x || !y) return !x && !y ? 0 : !x ? 1 : -1; // blanks last
        const c = type === "text" ? coll.compare(x, y) : (key(x) as number) - (key(y) as number);
        return p.order === "desc" ? -c : c;
      });
      return writeCsv([head, ...sorted], d);
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "csv-select-columns": {
    params: [{ key: "cols", kind: "text", label: L("Sütunlar, istenen sırayla (ad ya da numara)", "Columns in the order you want (name or number)"), default: "2, 1", mono: true }, { key: "drop", kind: "toggle", label: L("Bunun yerine bu sütunları çıkar", "Remove these columns instead"), default: false }],
    sample: CSV_SAMPLE,
    fn: (t, p, l) => {
      if (!t.trim()) return "";
      const d = sniffDelimiter(t);
      const [head = [], ...rows] = parseCsv(t, d);
      const want = String(p.cols).split(",").map((x) => x.trim()).filter(Boolean).map((c) => colIndex(head, c, l));
      const pick = b(p, "drop") ? head.map((_, i) => i).filter((i) => !want.includes(i)) : want;
      return writeCsv([head, ...rows].map((r) => pick.map((i) => r[i] ?? "")), d);
    },
    out: { name: "data.csv", type: "text/csv" },
  },
  "jsonl-to-json": {
    sample: L('{"id":1,"ad":"Ayşe"}\n{"id":2,"ad":"Can"}\n\n{"id":3,"ad":"Deniz"}', '{"id":1,"name":"Ada"}\n{"id":2,"name":"Alan"}\n\n{"id":3,"name":"Grace"}'),
    fn: (t, _p, l) => {
      const out: unknown[] = [];
      t.split(/\r?\n/).forEach((line, i) => {
        if (!line.trim()) return;
        try { out.push(JSON.parse(line)); } catch { throw new Error(l === "tr" ? `${i + 1}. satır geçerli JSON değil.` : `Line ${i + 1} is not valid JSON.`); }
      });
      return JSON.stringify(out, null, 2);
    },
    out: { name: "data.json", type: "application/json" },
  },
  "json-to-jsonl": {
    sample: ARR_SAMPLE,
    fn: (t, _p, l) => {
      if (!t.trim()) return "";
      const v = parseJson(t, l);
      return (Array.isArray(v) ? v : [v]).map((x) => JSON.stringify(x)).join("\n");
    },
    out: { name: "data.jsonl", type: "application/x-ndjson" },
  },
} satisfies Record<string, Op>;
