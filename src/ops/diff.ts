export type Part = { kind: "same" | "add" | "del"; value: string };

/** Myers O(ND) diff over arbitrary tokens; returns runs of same/added/removed tokens. */
export function diff<T>(a: T[], b: T[], eq: (x: T, y: T) => boolean = (x, y) => x === y): { kind: Part["kind"]; items: T[] }[] {
  const n = a.length, m = b.length, max = n + m;
  const v = new Int32Array(2 * max + 2);
  const trace: Int32Array[] = [];
  let found = false;
  for (let d = 0; d <= max && !found; d++) {
    trace.push(v.slice());
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && v[max + k - 1] < v[max + k + 1]) ? v[max + k + 1] : v[max + k - 1] + 1;
      let y = x - k;
      while (x < n && y < m && eq(a[x], b[y])) { x++; y++; }
      v[max + k] = x;
      if (x >= n && y >= m) { found = true; break; }
    }
  }
  // Walk the trace backwards to recover the edit script.
  const ops: { kind: Part["kind"]; item: T }[] = [];
  let x = n, y = m;
  for (let d = trace.length - 1; d >= 0; d--) {
    const vv = trace[d];
    const k = x - y;
    const prevK = k === -d || (k !== d && vv[max + k - 1] < vv[max + k + 1]) ? k + 1 : k - 1;
    const px = vv[max + prevK], py = px - prevK;
    while (x > px && y > py) {
      ops.push({ kind: "same", item: a[--x] });
      y--;
    }
    if (d > 0) {
      if (x === px) ops.push({ kind: "add", item: b[--y] });
      else ops.push({ kind: "del", item: a[--x] });
    }
  }
  ops.reverse();
  const runs: { kind: Part["kind"]; items: T[] }[] = [];
  for (const o of ops) {
    const last = runs[runs.length - 1];
    if (last?.kind === o.kind) last.items.push(o.item);
    else runs.push({ kind: o.kind, items: [o.item] });
  }
  return runs;
}

export const tokenize = (s: string) => s.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu) ?? [];

export function diffText(a: string, b: string, by: "line" | "word" | "char", opts: { ignoreCase?: boolean; ignoreSpace?: boolean } = {}): Part[] {
  const split = by === "line" ? (s: string) => s.split(/\r?\n/).map((l) => l + "\n") : by === "word" ? tokenize : (s: string) => [...s];
  const norm = (s: string) => {
    let t = s;
    if (opts.ignoreSpace) t = t.replace(/\s+/g, " ").trim();
    if (opts.ignoreCase) t = t.toLowerCase();
    return t;
  };
  return diff(split(a), split(b), (x, y) => norm(x) === norm(y)).map((r) => ({ kind: r.kind, value: r.items.join("") }));
}

export function diffStats(parts: Part[], by: "line" | "word" | "char") {
  const count = (s: string) => (by === "line" ? s.split("\n").length - 1 : by === "word" ? (s.match(/[\p{L}\p{N}_]+/gu) ?? []).length : [...s].length);
  let added = 0, removed = 0;
  for (const p of parts) if (p.kind === "add") added += count(p.value); else if (p.kind === "del") removed += count(p.value);
  return { added, removed };
}

/** Unified-diff style text (for copying). */
export function unified(parts: Part[]): string {
  return parts
    .flatMap((p) => p.value.replace(/\n$/, "").split("\n").map((l) => (p.kind === "add" ? "+ " : p.kind === "del" ? "- " : "  ") + l))
    .join("\n");
}
