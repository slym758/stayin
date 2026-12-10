/** "2d6+3", "d20", "3d8-1", "coin" */
export function parseDice(s: string): { n: number; sides: number; mod: number } | null {
  const m = s.replace(/\s/g, "").toLowerCase().match(/^(\d*)[dz](\d+)([+-]\d+)?$/);
  if (!m) return null;
  const n = m[1] ? Number(m[1]) : 1, sides = Number(m[2]), mod = m[3] ? Number(m[3]) : 0;
  if (n < 1 || n > 100 || sides < 2 || sides > 1000) return null;
  return { n, sides, mod };
}
