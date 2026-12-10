/** 1D barcode encoders. Output is a string of modules: "1" = bar, "0" = space. */

export type Symbology = "ean13" | "ean8" | "upca" | "code128";
/** groups: human-readable digits placed under module ranges [from, to) — may lie outside the bars (quiet zone). */
export interface Encoded { modules: string; text: string; guards?: number[][]; groups?: [string, number, number][] }

const L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
const R = L.map((p) => [...p].map((b) => (b === "1" ? "0" : "1")).join(""));
const G = R.map((p) => [...p].reverse().join(""));
const PARITY = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];

/** GS1 check digit: weights 3,1,3,… from the right. */
export function gs1Check(body: string): number {
  let s = 0;
  for (let i = 0; i < body.length; i++) s += Number(body[body.length - 1 - i]) * (i % 2 === 0 ? 3 : 1);
  return (10 - (s % 10)) % 10;
}

function withCheck(digits: string, len: number): string {
  const d = digits.replace(/\s|-/g, "");
  if (!/^\d+$/.test(d)) throw new Error("digits");
  if (d.length === len - 1) return d + gs1Check(d);
  if (d.length !== len) throw new Error(`length:${len - 1}`);
  if (gs1Check(d.slice(0, -1)) !== Number(d.at(-1))) throw new Error(`check:${gs1Check(d.slice(0, -1))}`);
  return d;
}

export function ean13(input: string): Encoded {
  const d = withCheck(input, 13);
  const par = PARITY[Number(d[0])];
  let m = "101";
  for (let i = 1; i <= 6; i++) m += (par[i - 1] === "L" ? L : G)[Number(d[i])];
  m += "01010";
  for (let i = 7; i <= 12; i++) m += R[Number(d[i])];
  m += "101";
  return { modules: m, text: d, guards: [[0, 3], [45, 50], [92, 95]], groups: [[d[0], -9, -1], [d.slice(1, 7), 3, 45], [d.slice(7), 50, 92]] };
}

export function ean8(input: string): Encoded {
  const d = withCheck(input, 8);
  let m = "101";
  for (let i = 0; i < 4; i++) m += L[Number(d[i])];
  m += "01010";
  for (let i = 4; i < 8; i++) m += R[Number(d[i])];
  m += "101";
  return { modules: m, text: d, guards: [[0, 3], [31, 36], [64, 67]], groups: [[d.slice(0, 4), 3, 31], [d.slice(4), 36, 64]] };
}

export function upca(input: string): Encoded {
  const d = withCheck(input, 12);
  const e = ean13("0" + d);
  return { ...e, text: d, guards: [[0, 10], [45, 50], [85, 95]], groups: [[d[0], -9, -1], [d.slice(1, 6), 10, 45], [d.slice(6, 11), 50, 85], [d[11], 96, 104]] };
}

/** Bar/space widths for Code 128 values 0–106 (106 = stop). */
export const C128 = ("212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 " +
  "221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 " +
  "231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 " +
  "314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 " +
  "111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 " +
  "114131 311141 411131 211412 211214 211232 2331112").split(" ");

const widths = (w: string) => [...w].map((n, i) => (i % 2 === 0 ? "1" : "0").repeat(Number(n))).join("");

/** Code 128: set C for all-digit even-length input (denser), set B otherwise (printable ASCII). */
export function code128(input: string): Encoded {
  if (!input) throw new Error("empty");
  const vals: number[] = [];
  if (/^\d+$/.test(input) && input.length % 2 === 0 && input.length >= 4) {
    vals.push(105);
    for (let i = 0; i < input.length; i += 2) vals.push(Number(input.slice(i, i + 2)));
  } else {
    vals.push(104);
    for (const ch of input) {
      const c = ch.charCodeAt(0);
      if (c < 32 || c > 126) throw new Error(`char:${ch}`);
      vals.push(c - 32);
    }
  }
  const check = vals.reduce((s, v, i) => s + v * (i || 1), 0) % 103;
  const m = [...vals, check].map((v) => widths(C128[v])).join("") + widths(C128[106]);
  return { modules: m, text: input };
}

export function encode(s: Symbology, input: string): Encoded {
  return s === "ean13" ? ean13(input) : s === "ean8" ? ean8(input) : s === "upca" ? upca(input) : code128(input);
}

/** SVG with quiet zones and human-readable text. */
export function toSvg(e: Encoded, o: { module: number; height: number; text: boolean; fg: string; bg: string }): string {
  const q = 10, W = (e.modules.length + 2 * q) * o.module, textH = o.text ? 14 * (o.module / 2) + 6 : 0, H = o.height + textH + 2 * o.module * 2;
  let rects = "";
  for (let i = 0; i < e.modules.length; ) {
    if (e.modules[i] !== "1") { i++; continue; }
    let j = i;
    while (e.modules[j] === "1") j++;
    const guard = e.guards?.some(([a, b]) => i >= a && i < b);
    rects += `<rect x="${(q + i) * o.module}" y="${o.module * 2}" width="${(j - i) * o.module}" height="${o.height + (guard && o.text ? textH / 2 : 0)}"/>`;
    i = j;
  }
  const fs = 7 * o.module, ty = o.module * 2 + o.height + textH - 4;
  const t = (str: string, x: number) => `<text x="${x}" y="${ty}" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="${fs}" text-anchor="middle" letter-spacing="${o.module}">${str.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;
  const txt = !o.text ? "" : e.groups ? e.groups.map(([g, a, b]) => t(g, (q + (a + b) / 2) * o.module)).join("") : t(e.text, W / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="${o.bg}"/><g fill="${o.fg}">${rects}${txt}</g></svg>`;
}
