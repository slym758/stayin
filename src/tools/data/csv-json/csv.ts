/** RFC 4180 CSV parser: quoted fields, escaped quotes, newlines inside quotes. */
export function parseCsv(text: string, delimiter = ","): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += ch;
    } else if (ch === '"' && field === "") quoted = true;
    else if (ch === delimiter) { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += ch;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.length > 1 || r[0] !== "");
}

/** Guess the delimiter from the first line. */
export function sniffDelimiter(text: string): string {
  const line = text.split(/\r?\n/, 1)[0] ?? "";
  const counts = [",", ";", "\t", "|"].map((d) => [d, line.split(d).length] as const);
  return counts.sort((a, b) => b[1] - a[1])[0][0];
}

function typed(v: string): unknown {
  if (/^-?\d+(\.\d+)?$/.test(v) && !/^-?0\d/.test(v)) return Number(v);
  if (v === "true" || v === "false") return v === "true";
  if (v === "") return null;
  return v;
}

export function csvToJson(text: string, opts: { header: boolean; types: boolean; delimiter?: string }): unknown[] {
  const rows = parseCsv(text, opts.delimiter ?? sniffDelimiter(text));
  const conv = opts.types ? typed : (v: string) => v;
  if (!opts.header) return rows.map((r) => r.map(conv));
  const [head = [], ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h || `column${i + 1}`, conv(r[i] ?? "")])));
}

const cell = (v: unknown, d: string) => {
  const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  return /["\r\n]/.test(s) || s.includes(d) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function jsonToCsv(text: string, delimiter = ","): string {
  const data: unknown = JSON.parse(text);
  const rows = Array.isArray(data) ? data : [data];
  if (rows.every(Array.isArray)) return (rows as unknown[][]).map((r) => r.map((v) => cell(v, delimiter)).join(delimiter)).join("\n");
  const keys = [...new Set(rows.flatMap((r) => (r && typeof r === "object" ? Object.keys(r) : [])))];
  const lines = rows.map((r) => keys.map((k) => cell((r as Record<string, unknown>)?.[k], delimiter)).join(delimiter));
  return [keys.map((k) => cell(k, delimiter)).join(delimiter), ...lines].join("\n");
}
