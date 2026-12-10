/** A plain HTTP request description, parsed from curl and rendered as code in several languages. */
export interface Req {
  method: string;
  url: string;
  headers: [string, string][];
  body?: string;
  user?: string;
  insecure?: boolean;
  followRedirects?: boolean;
}

/** Split a shell command line into words (handles '…', "…", $'…', backslash escapes and line continuations). */
export function shellWords(src: string): string[] {
  const s = src.replace(/\\\r?\n/g, " ").replace(/\^\r?\n/g, " ");
  const out: string[] = [];
  let cur = "", has = false, i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { if (has) { out.push(cur); cur = ""; has = false; } i++; continue; }
    has = true;
    if (c === "'") { const j = s.indexOf("'", i + 1); cur += s.slice(i + 1, j < 0 ? s.length : j); i = j < 0 ? s.length : j + 1; continue; }
    if (c === "$" && s[i + 1] === "'") {
      i += 2;
      while (i < s.length && s[i] !== "'") {
        if (s[i] === "\\") { const n = s[i + 1]; cur += n === "n" ? "\n" : n === "t" ? "\t" : n === "r" ? "\r" : n; i += 2; } else cur += s[i++];
      }
      i++;
      continue;
    }
    if (c === '"') {
      i++;
      while (i < s.length && s[i] !== '"') { if (s[i] === "\\" && /["\\$`]/.test(s[i + 1] ?? "")) { cur += s[i + 1]; i += 2; } else cur += s[i++]; }
      i++;
      continue;
    }
    if (c === "\\") { cur += s[i + 1] ?? ""; i += 2; continue; }
    cur += c;
    i++;
  }
  if (has) out.push(cur);
  return out;
}

export function parseCurl(cmd: string): Req {
  const w = shellWords(cmd.trim());
  if (w[0] !== "curl") throw new Error("curl");
  const r: Req = { method: "", url: "", headers: [] };
  const data: string[] = [];
  let get = false;
  for (let i = 1; i < w.length; i++) {
    let a = w[i];
    let val: string | undefined;
    if (a.startsWith("--") && a.includes("=")) { val = a.slice(a.indexOf("=") + 1); a = a.slice(0, a.indexOf("=")); }
    const next = () => val ?? w[++i] ?? "";
    switch (a) {
      case "-X": case "--request": r.method = next().toUpperCase(); break;
      case "-H": case "--header": { const h = next(); const k = h.indexOf(":"); if (k > 0) r.headers.push([h.slice(0, k).trim(), h.slice(k + 1).trim()]); break; }
      case "-d": case "--data": case "--data-raw": case "--data-binary": case "--data-ascii": data.push(next()); break;
      case "--data-urlencode": { const v = next(); const k = v.indexOf("="); data.push(k > 0 ? `${v.slice(0, k)}=${encodeURIComponent(v.slice(k + 1))}` : encodeURIComponent(v)); break; }
      case "--json": data.push(next()); r.headers.push(["Content-Type", "application/json"], ["Accept", "application/json"]); break;
      case "-u": case "--user": r.user = next(); break;
      case "-A": case "--user-agent": r.headers.push(["User-Agent", next()]); break;
      case "-e": case "--referer": r.headers.push(["Referer", next()]); break;
      case "-b": case "--cookie": r.headers.push(["Cookie", next()]); break;
      case "-k": case "--insecure": r.insecure = true; break;
      case "-L": case "--location": r.followRedirects = true; break;
      case "-G": case "--get": get = true; break;
      case "-I": case "--head": r.method = "HEAD"; break;
      case "--url": r.url = next(); break;
      case "-o": case "--output": case "-w": case "--write-out": case "--connect-timeout": case "-m": case "--max-time": case "--retry": next(); break;
      default:
        if (!a.startsWith("-") && !r.url) r.url = a;
    }
  }
  if (data.length) {
    if (get) r.url += (r.url.includes("?") ? "&" : "?") + data.join("&");
    else {
      r.body = data.join("&");
      if (!r.headers.some(([k]) => k.toLowerCase() === "content-type")) r.headers.push(["Content-Type", "application/x-www-form-urlencoded"]);
    }
  }
  if (!r.method) r.method = r.body !== undefined ? "POST" : "GET";
  if (!r.url) throw new Error("url");
  return r;
}

const q = (s: string) => JSON.stringify(s);
const sq = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;
const isJson = (r: Req) => r.headers.some(([k, v]) => k.toLowerCase() === "content-type" && v.includes("json"));
const jsonBody = (r: Req) => { try { return r.body !== undefined && isJson(r) ? JSON.parse(r.body) : undefined; } catch { return undefined; } };
const indent = (s: string, pad: string) => s.split("\n").join("\n" + pad);
const b64 = (s: string) => btoa(unescape(encodeURIComponent(s)));
const allHeaders = (r: Req): [string, string][] => (r.user ? [...r.headers, ["Authorization", `Basic ${b64(r.user)}`]] : r.headers);

export const LANGS = ["curl", "fetch", "axios", "node", "python", "httpie", "go", "php", "powershell"] as const;
export type Lang = (typeof LANGS)[number];

export function toCode(r: Req, lang: Lang): string {
  const H = allHeaders(r);
  const jb = jsonBody(r);
  switch (lang) {
    case "curl": {
      const parts = [`curl${r.method !== "GET" || r.body !== undefined ? ` -X ${r.method}` : ""} ${sq(r.url)}`];
      if (r.followRedirects) parts.push("-L");
      if (r.insecure) parts.push("-k");
      for (const [k, v] of r.headers) parts.push(`-H ${sq(`${k}: ${v}`)}`);
      if (r.user) parts.push(`-u ${sq(r.user)}`);
      if (r.body !== undefined) parts.push(`--data-raw ${sq(r.body)}`);
      return parts.join(" \\\n  ");
    }
    case "fetch":
    case "node": {
      const opts: string[] = [`method: ${q(r.method)}`];
      if (H.length) opts.push(`headers: {\n${H.map(([k, v]) => `    ${q(k)}: ${q(v)},`).join("\n")}\n  }`);
      if (r.body !== undefined) opts.push(jb !== undefined ? `body: JSON.stringify(${indent(JSON.stringify(jb, null, 2), "  ")})` : `body: ${q(r.body)}`);
      const call = `const res = await fetch(${q(r.url)}, {\n  ${opts.join(",\n  ")},\n});\n`;
      const read = `const data = await res.${r.headers.some(([k, v]) => k.toLowerCase() === "accept" && v.includes("json")) || isJson(r) ? "json" : "text"}();\nconsole.log(res.status, data);`;
      return (lang === "node" ? "// Node.js 18+ (built-in fetch)\n" : "") + call + read;
    }
    case "axios": {
      const lines = [`method: ${q(r.method.toLowerCase())}`, `url: ${q(r.url)}`];
      if (H.length) lines.push(`headers: {\n${H.map(([k, v]) => `    ${q(k)}: ${q(v)},`).join("\n")}\n  }`);
      if (r.body !== undefined) lines.push(`data: ${jb !== undefined ? indent(JSON.stringify(jb, null, 2), "  ") : q(r.body)}`);
      if (r.followRedirects === false) lines.push("maxRedirects: 0");
      return `import axios from "axios";\n\nconst { data, status } = await axios({\n  ${lines.join(",\n  ")},\n});\nconsole.log(status, data);`;
    }
    case "python": {
      const hs = r.headers.length ? `headers = {\n${r.headers.map(([k, v]) => `    ${q(k)}: ${q(v)},`).join("\n")}\n}\n\n` : "";
      const args = [q(r.url)];
      if (r.headers.length) args.push("headers=headers");
      if (r.body !== undefined) args.push(jb !== undefined ? `json=${pyLiteral(jb, "")}` : `data=${q(r.body)}`);
      if (r.user) { const k = r.user.indexOf(":"); const u = k < 0 ? r.user : r.user.slice(0, k); const p = k < 0 ? "" : r.user.slice(k + 1); args.push(`auth=(${q(u)}, ${q(p)})`); }
      if (r.insecure) args.push("verify=False");
      const std = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"].includes(r.method);
      const call = std ? `requests.${r.method.toLowerCase()}(${args.join(", ")})` : `requests.request(${[q(r.method), ...args].join(", ")})`;
      return `import requests\n\n${hs}res = ${call}\nprint(res.status_code, res.text)`;
    }
    case "httpie": {
      const parts = [`http ${r.followRedirects ? "--follow " : ""}${r.insecure ? "--verify=no " : ""}${r.method} ${sq(r.url)}`];
      for (const [k, v] of r.headers) parts.push(sq(`${k}:${v}`));
      if (r.user) parts.push(`-a ${sq(r.user)}`);
      return r.body !== undefined ? `echo ${sq(r.body)} | ${parts.join(" ")}` : parts.join(" ");
    }
    case "go": {
      const body = r.body !== undefined ? `strings.NewReader(${"`" + r.body.replace(/`/g, "` + \"`\" + `") + "`"})` : "nil";
      return `package main\n\nimport (\n\t"fmt"\n\t"io"\n\t"net/http"${r.body !== undefined ? '\n\t"strings"' : ""}\n)\n\nfunc main() {\n\treq, err := http.NewRequest(${q(r.method)}, ${q(r.url)}, ${body})\n\tif err != nil {\n\t\tpanic(err)\n\t}\n${H.map(([k, v]) => `\treq.Header.Set(${q(k)}, ${q(v)})\n`).join("")}\tres, err := http.DefaultClient.Do(req)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer res.Body.Close()\n\tb, _ := io.ReadAll(res.Body)\n\tfmt.Println(res.StatusCode, string(b))\n}`;
    }
    case "php": {
      const o = [`CURLOPT_URL => ${q(r.url)}`, "CURLOPT_RETURNTRANSFER => true", `CURLOPT_CUSTOMREQUEST => ${q(r.method)}`];
      if (H.length) o.push(`CURLOPT_HTTPHEADER => [\n${H.map(([k, v]) => `        ${sq(`${k}: ${v}`)},`).join("\n")}\n    ]`);
      if (r.body !== undefined) o.push(`CURLOPT_POSTFIELDS => ${sq(r.body)}`);
      if (r.followRedirects) o.push("CURLOPT_FOLLOWLOCATION => true");
      if (r.insecure) o.push("CURLOPT_SSL_VERIFYPEER => false");
      return `<?php\n$ch = curl_init();\ncurl_setopt_array($ch, [\n    ${o.join(",\n    ")},\n]);\n$response = curl_exec($ch);\n$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);\ncurl_close($ch);\necho $status . PHP_EOL . $response;`;
    }
    case "powershell": {
      const ps = (s: string) => `'${s.replace(/'/g, "''")}'`;
      const hs = H.filter(([k]) => k.toLowerCase() !== "content-type");
      const ct = H.find(([k]) => k.toLowerCase() === "content-type")?.[1];
      const lines = [`$params = @{`, `    Uri = ${ps(r.url)}`, `    Method = ${ps(r.method)}`];
      if (hs.length) lines.push(`    Headers = @{\n${hs.map(([k, v]) => `        ${ps(k)} = ${ps(v)}`).join("\n")}\n    }`);
      if (ct) lines.push(`    ContentType = ${ps(ct)}`);
      if (r.body !== undefined) lines.push(`    Body = ${ps(r.body)}`);
      if (r.insecure) lines.push("    SkipCertificateCheck = $true");
      return `${lines.join("\n")}\n}\n$response = Invoke-RestMethod @params\n$response`;
    }
  }
}

function pyLiteral(v: unknown, pad: string): string {
  if (v === null) return "None";
  if (v === true) return "True";
  if (v === false) return "False";
  if (Array.isArray(v)) return v.length ? `[\n${v.map((x) => `${pad}    ${pyLiteral(x, pad + "    ")},`).join("\n")}\n${pad}]` : "[]";
  if (typeof v === "object") { const e = Object.entries(v as object); return e.length ? `{\n${e.map(([k, x]) => `${pad}    ${JSON.stringify(k)}: ${pyLiteral(x, pad + "    ")},`).join("\n")}\n${pad}}` : "{}"; }
  return JSON.stringify(v);
}
