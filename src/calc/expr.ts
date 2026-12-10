/**
 * Safe math expression evaluator (no eval). Recursive descent:
 *   expr   := term (('+' | '-') term)*
 *   term   := unary (('*' | '/' | '%' | implicit) unary)*
 *   unary  := ('-' | '+') unary | power
 *   power  := postfix ('^' unary)?          (right-assoc, -2^2 = -4)
 *   postfix:= primary ('!' | '%')*  ... where trailing % means /100
 *   primary:= number | const | func '(' expr ')' | func primary | '(' expr ')' | '|' expr '|'
 */

export type Angle = "deg" | "rad";
type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

const FUNCS: Record<string, (x: number, a: Angle) => number> = {
  sin: (x, a) => Math.sin(toRad(x, a)), cos: (x, a) => Math.cos(toRad(x, a)), tan: (x, a) => tanSafe(toRad(x, a)),
  asin: (x, a) => fromRad(Math.asin(x), a), acos: (x, a) => fromRad(Math.acos(x), a), atan: (x, a) => fromRad(Math.atan(x), a),
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh,
  sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log10, log2: Math.log2, exp: Math.exp,
  abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
};
const CONSTS: Record<string, number> = { pi: Math.PI, "π": Math.PI, e: Math.E, phi: (1 + Math.sqrt(5)) / 2, "φ": (1 + Math.sqrt(5)) / 2, tau: 2 * Math.PI };

const toRad = (x: number, a: Angle) => (a === "deg" ? (x * Math.PI) / 180 : x);
const fromRad = (x: number, a: Angle) => (a === "deg" ? (x * 180) / Math.PI : x);
/** tan(90°) is undefined: return Infinity instead of 1.6e16. */
function tanSafe(r: number) { const c = Math.cos(r); return Math.abs(c) < 1e-15 ? Infinity : Math.sin(r) / c; }
/** Snap tiny float noise: sin(180°) → 0, 0.1+0.2 → 0.3. */
export const clean = (x: number) => (Number.isFinite(x) ? (Math.abs(x) < 1e-13 ? 0 : Number(x.toPrecision(14))) : x);

export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return gamma(n + 1);
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
/** Lanczos approximation, for non-integer factorials. */
function gamma(z: number): number {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  z -= 1;
  let x = c[0];
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i);
  const t = z + g + 0.5;
  return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * x;
}

function tokenize(src: string): Tok[] {
  const s = src.replace(/×/g, "*").replace(/[÷:]/g, "/").replace(/[−–]/g, "-").replace(/√/g, "sqrt").replace(/\*\*/g, "^").replace(/²/g, "^2").replace(/³/g, "^3");
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    const num = s.slice(i).match(/^(\d+[.,]?\d*|[.,]\d+)(e[+-]?\d+)?/i);
    if (num) { out.push({ t: "num", v: Number(num[0].replace(",", ".")) }); i += num[0].length; continue; }
    const id = s.slice(i).match(/^([a-zA-Z]+|π|φ)/);
    if (id) {
      let w = id[0].toLowerCase();
      if (w === "log" && s[i + 3] === "2" && !/\d/.test(s[i + 4] ?? "")) w = "log2"; // log2(8) but log20 = log(20)
      out.push({ t: "id", v: w });
      i += w.length;
      continue;
    }
    if ("+-*/^()!%|".includes(ch)) { out.push({ t: "op", v: ch }); i++; continue; }
    throw new Error(`?${ch}`);
  }
  return out;
}

export function evaluate(src: string, angle: Angle = "deg", vars: Record<string, number> = {}): number {
  const tk = tokenize(src);
  let p = 0;
  const peek = () => tk[p];
  const isOp = (v: string) => peek()?.t === "op" && peek().v === v;
  const eat = (v: string) => { if (!isOp(v)) throw new Error(v); p++; };

  const startsPrimary = () => { const k = peek(); return !!k && (k.t === "num" || k.t === "id" || (k.t === "op" && (k.v === "(" || k.v === "|"))); };

  function expr(): number {
    let x = term();
    while (isOp("+") || isOp("-")) { const o = tk[p++].v; const y = term(); x = o === "+" ? x + y : x - y; }
    return x;
  }
  function term(): number {
    let x = unary();
    for (;;) {
      if (isOp("*")) { p++; x *= unary(); }
      else if (isOp("/")) { p++; x /= unary(); }
      else if (isOp("%") && tk[p + 1] && (tk[p + 1].t !== "op" || tk[p + 1].v === "(" || tk[p + 1].v === "-")) { p++; const y = unary(); x = ((x % y) + y) % y; }
      else if (startsPrimary() && !isOp("|")) x *= unary(); // implicit: 2pi, 3(4), 2sin30
      else return x;
    }
  }
  function unary(): number {
    if (isOp("-")) { p++; return -unary(); }
    if (isOp("+")) { p++; return unary(); }
    return power();
  }
  function power(): number {
    const b = postfix();
    if (isOp("^")) { p++; return b ** unary(); }
    return b;
  }
  function postfix(): number {
    let x = primary();
    for (;;) {
      if (isOp("!")) { p++; x = factorial(x); }
      else if (isOp("%") && !(tk[p + 1] && (tk[p + 1].t !== "op" || tk[p + 1].v === "(" || tk[p + 1].v === "-"))) { p++; x /= 100; }
      else return x;
    }
  }
  function primary(): number {
    const k = peek();
    if (!k) throw new Error("end");
    if (k.t === "num") { p++; return k.v; }
    if (k.t === "op" && k.v === "(") { p++; const x = expr(); if (isOp(")")) p++; return x; } // tolerate a missing ")"
    if (k.t === "op" && k.v === "|") { p++; const x = expr(); eat("|"); return Math.abs(x); }
    if (k.t === "id") {
      p++;
      if (k.v in FUNCS) {
        const f = FUNCS[k.v];
        if (isOp("(")) { p++; const x = expr(); if (isOp(")")) p++; return f(x, angle); }
        return f(power(), angle); // sin30, sqrt2, ln e
      }
      if (k.v in vars) return vars[k.v];
      if (k.v in CONSTS) return CONSTS[k.v];
      throw new Error(k.v);
    }
    throw new Error(k.v);
  }

  const r = expr();
  if (p < tk.length) throw new Error(String(tk[p].v));
  return clean(r);
}
