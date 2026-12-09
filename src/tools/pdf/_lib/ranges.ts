/**
 * Parse "1-3, 5, 8-" into 0-based page index groups for a document with
 * `total` pages. Each comma-separated part becomes one group. Out-of-range
 * numbers are clamped; an empty string means "every page on its own".
 */
export function parseRanges(input: string, total: number): number[][] {
  const text = input.trim();
  if (!text) return Array.from({ length: total }, (_, i) => [i]);
  const groups: number[][] = [];
  for (const part of text.split(/[,;]/)) {
    const p = part.trim();
    if (!p) continue;
    const m = /^(\d*)\s*-\s*(\d*)$/.exec(p) ?? /^(\d+)$/.exec(p);
    if (!m) throw new Error(`"${p}"`);
    const from = Math.max(1, Number(m[1] || 1));
    const to = Math.min(total, m.length > 2 ? Number(m[2] || total) : from);
    if (from > to) continue;
    groups.push(Array.from({ length: to - from + 1 }, (_, i) => from - 1 + i));
  }
  if (!groups.length) throw new Error(input);
  return groups;
}
