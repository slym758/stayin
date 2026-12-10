/** PINs people guess first: repeats, runs, mirrored halves, years and pairs. */
export function weakPin(p: string): boolean {
  const d = Array.from(p, Number);
  if (new Set(d).size <= Math.ceil(p.length / 3)) return true;
  const step = d[1] - d[0];
  if (Math.abs(step) <= 1 && d.every((x, i) => i === 0 || x - d[i - 1] === step)) return true;
  if (p.length === 4 && /^(19|20)\d\d$/.test(p)) return true;
  if (p.length % 2 === 0 && p.slice(0, p.length / 2) === p.slice(p.length / 2)) return true;
  if (p === [...p].reverse().join("")) return true;
  return false;
}
