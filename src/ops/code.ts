import type { Op, Values } from "./types";

const L = (tr: string, en: string) => ({ tr, en });
const INDENT = { key: "indent", kind: "choice" as const, label: L("Girinti", "Indent"), default: "2", options: [{ value: "2", label: L("2 boşluk", "2 spaces") }, { value: "4", label: L("4 boşluk", "4 spaces") }, { value: "tab", label: L("Sekme", "Tab") }] };
const pad = (p: Values) => (p.indent === "tab" ? "\t" : " ".repeat(Number(p.indent) || 2));


/* ---------- CSS ---------- */

/** Splits CSS into tokens while keeping strings and comments whole. */
function cssTokens(css: string): string[] {
  return css.match(/\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)|[{};]|[^{};"'/]+|\//g) ?? [];
}
export function minifyCss(css: string, keepImportant = true): string {
  return cssTokens(css)
    .map((t) => {
      if (t.startsWith("/*")) return keepImportant && t.startsWith("/*!") ? t : "";
      if (/^["']|^url\(/.test(t)) return t;
      return t.replace(/\s+/g, " ").replace(/\s*([:;,>+~{}()])\s*/g, "$1").replace(/;}/g, "}");
    })
    .join("")
    .replace(/\s*([{};])\s*/g, "$1")
    .replace(/;}/g, "}")
    .replace(/(:|\s)0(?:px|em|rem|%)(?=[;\s}])/g, "$10")
    .trim();
}
export function formatCss(css: string, ind: string): string {
  let depth = 0, out = "", line = "";
  const flush = () => { if (line.trim()) out += ind.repeat(depth) + line.trim() + "\n"; line = ""; };
  for (const t of cssTokens(css)) {
    if (t === "{") { out += ind.repeat(depth) + line.trim().replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ") + " {\n"; line = ""; depth++; }
    else if (t === "}") { if (line.trim()) line = line.trim().replace(/\s*:\s*/, ": ") + ";"; flush(); depth = Math.max(0, depth - 1); out += ind.repeat(depth) + "}\n" + (depth === 0 ? "\n" : ""); }
    else if (t === ";") { line = line.trim().replace(/\s*:\s*/, ": ") + ";"; flush(); }
    else if (t.startsWith("/*")) { flush(); out += ind.repeat(depth) + t + "\n"; }
    else line += /^["']|^url\(/.test(t) ? t : t.replace(/\s+/g, " ");
  }
  flush();
  return out.replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/* ---------- HTML / XML ---------- */

const VOID = new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
const RAW = new Set(["script", "style", "pre", "textarea"]);
type Tok = { kind: "open" | "close" | "self" | "text" | "comment" | "decl"; name?: string; raw: string };
export function markupTokens(src: string): Tok[] {
  const out: Tok[] = [];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\?[\s\S]*?\?>|<\/\s*([\w:.-]+)\s*>|<([\w:.-]+)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  let last = 0;
  for (let m; (m = re.exec(src)); ) {
    if (m.index > last) out.push({ kind: "text", raw: src.slice(last, m.index) });
    const [raw, close, open, , slash] = m;
    if (raw.startsWith("<!--")) out.push({ kind: "comment", raw });
    else if (raw.startsWith("<!") || raw.startsWith("<?")) out.push({ kind: "decl", raw });
    else if (close) out.push({ kind: "close", name: close.toLowerCase(), raw });
    else {
      const name = open.toLowerCase();
      out.push({ kind: slash || VOID.has(name) ? "self" : "open", name, raw });
      if (!slash && RAW.has(name)) {
        const end = src.toLowerCase().indexOf(`</${name}`, re.lastIndex);
        const stop = end < 0 ? src.length : end;
        if (stop > re.lastIndex) out.push({ kind: "text", raw: src.slice(re.lastIndex, stop), name: "raw" });
        re.lastIndex = stop;
      }
    }
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ kind: "text", raw: src.slice(last) });
  return out;
}
const INLINE = new Set("a abbr b bdi bdo br cite code data dfn em i kbd label mark q s samp small span strong sub sup time u var wbr img".split(" "));
/** Glue inline elements and their text into single text tokens so "a <b>b</b>." stays on one line. */
function joinInline(tokens: Tok[]): Tok[] {
  const out: Tok[] = [];
  let buf = "";
  const flush = () => { if (buf.trim()) out.push({ kind: "text", raw: buf }); buf = ""; };
  for (const t of tokens) {
    const inline = t.kind === "text" ? t.name !== "raw" : (t.kind === "open" || t.kind === "close" || t.kind === "self") && INLINE.has(t.name ?? "");
    if (inline && !(t.kind === "self" && t.name === "img" && !buf.trim())) buf += t.raw;
    else { flush(); out.push(t); }
  }
  flush();
  return out;
}
export function formatMarkup(src: string, ind: string, xml = false): string {
  const lines: string[] = [];
  let depth = 0;
  for (const t of xml ? markupTokens(src) : joinInline(markupTokens(src))) {
    if (t.kind === "text") {
      if (t.name === "raw") { const body = t.raw.replace(/^\n+|\s+$/g, ""); if (body) lines.push(body.split("\n").map((l) => ind.repeat(depth) + l.trimStart()).join("\n")); continue; }
      const s = t.raw.replace(/\s+/g, " ").trim();
      if (s) lines.push(ind.repeat(depth) + s);
    } else if (t.kind === "close") {
      depth = Math.max(0, depth - 1);
      // Keep <p>short</p> on one line.
      const prev = lines[lines.length - 1], prev2 = lines[lines.length - 2];
      if (prev !== undefined && prev2 !== undefined && !prev.trim().startsWith("<") && prev2.trim().endsWith(">") && prev2.trim().startsWith(`<${t.name}`) && (prev2 + prev).length < 100) {
        lines.splice(-2, 2, prev2 + prev.trim() + t.raw);
      } else lines.push(ind.repeat(depth) + t.raw);
    } else {
      lines.push(ind.repeat(depth) + t.raw.replace(/\s+/g, " "));
      if (t.kind === "open") depth++;
    }
  }
  return lines.join("\n") + "\n";
}
export function minifyMarkup(src: string, keepComments = false): string {
  return markupTokens(src)
    .map((t) => {
      if (t.kind === "comment") return keepComments || /^<!--\[if/.test(t.raw) ? t.raw : "";
      if (t.kind === "text") return t.name === "raw" ? t.raw.trim() : t.raw.replace(/\s+/g, " ");
      return t.raw.replace(/\s+/g, " ").replace(/\s+(\/?>)$/, "$1");
    })
    .join("")
    .replace(/>\s+</g, "><")
    .trim();
}
/** Well-formedness check: balanced tags, one root, quoted attributes, no stray &. */
export function checkXml(src: string, locale: string): string {
  const tr = locale === "tr";
  const s = src.trim();
  if (!s) return "";
  const lineOf = (i: number) => s.slice(0, i).split("\n").length;
  const stack: { name: string; at: number }[] = [];
  let roots = 0, pos = 0;
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<!DOCTYPE[^>]*>|<\?[\s\S]*?\?>|<\/([^\s>]+)\s*>|<([^\s/>!?]+)([^>]*?)(\/?)>|<|&(?!(?:[a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);)/g;
  for (let m; (m = re.exec(s)); ) {
    const at = m.index;
    if (stack.length === 0 && s.slice(pos, at).trim() && roots) return (tr ? "✗ Kök öğenin dışında metin var, satır " : "✗ Text outside the root element, line ") + lineOf(at);
    pos = re.lastIndex;
    if (m[0] === "<") return (tr ? "✗ Kapanmamış ya da bozuk etiket, satır " : "✗ Broken or unclosed tag, line ") + lineOf(at);
    if (m[0].startsWith("&")) return (tr ? "✗ Kaçışsız & karakteri (&amp; kullanın), satır " : "✗ Unescaped & (use &amp;), line ") + lineOf(at);
    if (m[1]) {
      const top = stack.pop();
      if (!top) return (tr ? `✗ Açılmamış </${m[1]}>, satır ` : `✗ </${m[1]}> was never opened, line `) + lineOf(at);
      if (top.name !== m[1]) return (tr ? `✗ <${top.name}> (satır ${lineOf(top.at)}) </${m[1]}> ile kapatılmış, satır ` : `✗ <${top.name}> (line ${lineOf(top.at)}) closed by </${m[1]}>, line `) + lineOf(at);
    } else if (m[2]) {
      const attrs = m[3];
      const bad = attrs.replace(/\s+[^\s=]+\s*=\s*("[^"]*"|'[^']*')/g, "").trim();
      if (bad) return (tr ? `✗ <${m[2]}> içinde tırnaksız ya da bozuk öznitelik: ${bad.slice(0, 30)}, satır ` : `✗ Unquoted or broken attribute in <${m[2]}>: ${bad.slice(0, 30)}, line `) + lineOf(at);
      const names = [...attrs.matchAll(/([^\s=]+)\s*=/g)].map((x) => x[1]);
      const dup = names.find((n, i) => names.indexOf(n) !== i);
      if (dup) return (tr ? `✗ Tekrarlanan öznitelik ${dup}, satır ` : `✗ Duplicate attribute ${dup}, line `) + lineOf(at);
      if (stack.length === 0) { roots++; if (roots > 1) return (tr ? "✗ Birden fazla kök öğe, satır " : "✗ More than one root element, line ") + lineOf(at); }
      if (!m[4]) stack.push({ name: m[2], at });
    }
  }
  if (stack.length) { const t = stack[stack.length - 1]; return (tr ? `✗ <${t.name}> kapatılmamış (satır ${lineOf(t.at)})` : `✗ <${t.name}> is never closed (line ${lineOf(t.at)})`); }
  if (!roots) return tr ? "✗ Kök öğe yok" : "✗ No root element";
  return tr ? "✓ XML iyi biçimlendirilmiş (well-formed)." : "✓ The XML is well-formed.";
}

/* ---------- SQL ---------- */
export function minifySql(sql: string, keepComments = false): string {
  const kept: string[] = [];
  const hold = (t: string) => `\u0000${kept.push(t) - 1}\u0000`;
  const body = sql.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"|`[^`]*`|--[^\n]*|\/\*[\s\S]*?\*\//g, (t) =>
    /^(--|\/\*)/.test(t) ? (keepComments && t.startsWith("/*") ? ` ${hold(t)} ` : " ") : hold(t),
  );
  return body
    .replace(/\s+/g, " ")
    .replace(/\s*([(),;=<>+*])\s*/g, "$1")
    .trim()
    .replace(/\u0000(\d+)\u0000/g, (_, i: string) => kept[Number(i)]);
}

export const OPS = {
  "css-minifier": {
    params: [{ key: "keep", kind: "toggle", label: L("/*! lisans yorumlarını koru */", "Keep /*! license comments */"), default: true }],
    sample: L(".kart {\n  color: #1a1915;   /* yazı rengi */\n  margin: 0px 0px 16px;\n}\n\n.kart:hover , .kart:focus {\n  background: url( \"arka plan.png\" );\n}", ".card {\n  color: #1a1915;   /* text colour */\n  margin: 0px 0px 16px;\n}\n\n.card:hover , .card:focus {\n  background: url( \"bg image.png\" );\n}"),
    fn: (t, p) => minifyCss(t, p.keep === true),
    out: { name: "style.min.css", type: "text/css" },
  },
  "css-formatter": {
    params: [INDENT],
    sample: L(".kart{color:#1a1915;margin:0 0 16px}.kart:hover,.kart:focus{background:#fff}@media (max-width:600px){.kart{margin:0}}", ".card{color:#1a1915;margin:0 0 16px}.card:hover,.card:focus{background:#fff}@media (max-width:600px){.card{margin:0}}"),
    fn: (t, p) => formatCss(t, pad(p)),
    out: { name: "style.css", type: "text/css" },
  },
  "html-minifier": {
    params: [{ key: "comments", kind: "toggle", label: L("Yorumları koru", "Keep comments"), default: false }],
    sample: L("<!-- başlık -->\n<header class=\"ust\">\n    <h1>  Merhaba   dünya </h1>\n    <img src=\"logo.png\"  alt=\"Logo\" />\n</header>\n<pre>  boşluklar\n  korunur</pre>", "<!-- header -->\n<header class=\"top\">\n    <h1>  Hello   world </h1>\n    <img src=\"logo.png\"  alt=\"Logo\" />\n</header>\n<pre>  spaces\n  are kept</pre>"),
    fn: (t, p) => minifyMarkup(t, p.comments === true),
    out: { name: "index.min.html", type: "text/html" },
  },
  "html-formatter": {
    params: [INDENT],
    sample: L("<div class=\"kart\"><h2>Başlık</h2><p>Kısa bir <b>paragraf</b>.</p><ul><li>Bir</li><li>İki</li></ul><img src=\"a.png\" alt=\"\"></div>", "<div class=\"card\"><h2>Title</h2><p>A short <b>paragraph</b>.</p><ul><li>One</li><li>Two</li></ul><img src=\"a.png\" alt=\"\"></div>"),
    fn: (t, p) => formatMarkup(t, pad(p)),
    out: { name: "index.html", type: "text/html" },
  },
  "xml-formatter": {
    params: [{ key: "mode", kind: "choice", label: L("İşlem", "Action"), default: "pretty", options: [{ value: "pretty", label: L("Düzenle", "Pretty-print") }, { value: "minify", label: L("Küçült", "Minify") }] }, INDENT],
    sample: L('<?xml version="1.0"?><katalog><kitap id="1"><ad>Tutunamayanlar</ad><yazar>Oğuz Atay</yazar></kitap><kitap id="2"><ad>Kürk Mantolu Madonna</ad></kitap></katalog>', '<?xml version="1.0"?><catalog><book id="1"><title>Dune</title><author>Frank Herbert</author></book><book id="2"><title>Emma</title></book></catalog>'),
    fn: (t, p) => (p.mode === "minify" ? minifyMarkup(t) : formatMarkup(t, pad(p), true)),
    out: { name: "data.xml", type: "application/xml" },
  },
  "xml-validator": {
    sample: L('<katalog>\n  <kitap id="1">\n    <ad>Simyacı</ad>\n  </kitap>\n  <kitap id=2>\n</katalog>', '<catalog>\n  <book id="1">\n    <title>Dune</title>\n  </book>\n  <book id=2>\n</catalog>'),
    fn: (t, _p, l) => checkXml(t, l),
  },
  "sql-minifier": {
    params: [{ key: "comments", kind: "toggle", label: L("/* */ yorumlarını koru", "Keep /* */ comments"), default: false }],
    sample: L("-- aktif kullanıcılar\nSELECT id,\n       ad,\n       e_posta\nFROM   kullanicilar\nWHERE  durum = 'aktif'   -- yalnızca aktif\n  AND  kayit_tarihi >= '2026-01-01'\nORDER  BY ad;", "-- active users\nSELECT id,\n       name,\n       email\nFROM   users\nWHERE  status = 'active'   -- only active\n  AND  created_at >= '2026-01-01'\nORDER  BY name;"),
    fn: (t, p) => minifySql(t, p.comments === true),
    out: { name: "query.sql", type: "application/sql" },
  },
} satisfies Record<string, Op>;
