export type Change = { kind: "added" | "removed" | "changed"; path: string; from?: unknown; to?: unknown };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const key = (path: string, k: string) => (/^[A-Za-z_$][\w$]*$/.test(k) ? `${path}.${k}` : `${path}[${JSON.stringify(k)}]`);
const stable = (v: unknown): string => (Array.isArray(v) ? `[${v.map(stable).join(",")}]` : isObj(v) ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}` : JSON.stringify(v));

/** Structural diff with JSONPath-like paths. With ignoreOrder, arrays are compared as multisets. */
export function jsonDiff(a: unknown, b: unknown, ignoreOrder = false, path = "$", out: Change[] = []): Change[] {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (ignoreOrder) {
      const left = a.map(stable), right = b.map(stable);
      const pool = new Map<string, number>();
      for (const s of right) pool.set(s, (pool.get(s) ?? 0) + 1);
      a.forEach((v, i) => { const s = left[i]; if (pool.get(s)) pool.set(s, pool.get(s)! - 1); else out.push({ kind: "removed", path: `${path}[${i}]`, from: v }); });
      const left2 = new Map<string, number>();
      for (const s of left) left2.set(s, (left2.get(s) ?? 0) + 1);
      b.forEach((v, i) => { const s = right[i]; if (left2.get(s)) left2.set(s, left2.get(s)! - 1); else out.push({ kind: "added", path: `${path}[${i}]`, to: v }); });
      return out;
    }
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) {
      if (i >= a.length) out.push({ kind: "added", path: `${path}[${i}]`, to: b[i] });
      else if (i >= b.length) out.push({ kind: "removed", path: `${path}[${i}]`, from: a[i] });
      else jsonDiff(a[i], b[i], ignoreOrder, `${path}[${i}]`, out);
    }
    return out;
  }
  if (isObj(a) && isObj(b)) {
    for (const k of Object.keys(a)) {
      if (!(k in b)) out.push({ kind: "removed", path: key(path, k), from: a[k] });
      else jsonDiff(a[k], b[k], ignoreOrder, key(path, k), out);
    }
    for (const k of Object.keys(b)) if (!(k in a)) out.push({ kind: "added", path: key(path, k), to: b[k] });
    return out;
  }
  if (stable(a) !== stable(b)) out.push({ kind: "changed", path, from: a, to: b });
  return out;
}
