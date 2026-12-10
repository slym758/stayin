/** Seamless SVG tiles. Each returns a tile the given size; tile them to fill any area. */
export type PatternKind = "dots" | "grid" | "stripes" | "checker" | "zigzag" | "waves" | "triangles" | "plus" | "diamonds" | "circles";
export const PATTERN_KINDS: PatternKind[] = ["dots", "grid", "stripes", "checker", "zigzag", "waves", "triangles", "plus", "diamonds", "circles"];

const f = (n: number) => +n.toFixed(2);

export function patternTile(kind: PatternKind, s: number, fg: string, bg: string, stroke: number): string {
  const sw = f(Math.max(0.5, stroke));
  const h = f(s / 2);
  let body = "";
  switch (kind) {
    case "dots":
      body = `<circle cx="${h}" cy="${h}" r="${f(s * 0.16 * (stroke / 2))}" fill="${fg}"/>`;
      break;
    case "grid":
      body = `<path d="M${s} 0H0V${s}" fill="none" stroke="${fg}" stroke-width="${sw * 2}"/>`;
      break;
    case "stripes":
      body = `<path d="M-${h} ${h}L${h} -${h}M0 ${s}L${s} 0M${h} ${f(s * 1.5)}L${f(s * 1.5)} ${h}" stroke="${fg}" stroke-width="${f(sw * 3)}"/>`;
      break;
    case "checker":
      body = `<rect width="${h}" height="${h}" fill="${fg}"/><rect x="${h}" y="${h}" width="${h}" height="${h}" fill="${fg}"/>`;
      break;
    case "zigzag":
      body = `<path d="M0 ${f(s * 0.7)}L${h} ${f(s * 0.3)}L${s} ${f(s * 0.7)}" fill="none" stroke="${fg}" stroke-width="${sw * 2}" stroke-linejoin="round"/>`;
      break;
    case "waves":
      body = `<path d="M0 ${h}C${f(s * 0.25)} ${f(s * 0.2)} ${f(s * 0.25)} ${f(s * 0.2)} ${h} ${h}S${f(s * 0.75)} ${f(s * 0.8)} ${s} ${h}" fill="none" stroke="${fg}" stroke-width="${sw * 2}"/>`;
      break;
    case "triangles":
      body = `<path d="M0 ${s}L${h} 0L${s} ${s}Z" fill="${fg}"/>`;
      break;
    case "plus":
      body = `<path d="M${h} ${f(s * 0.3)}V${f(s * 0.7)}M${f(s * 0.3)} ${h}H${f(s * 0.7)}" stroke="${fg}" stroke-width="${sw * 2}" stroke-linecap="round"/>`;
      break;
    case "diamonds":
      body = `<path d="M${h} ${f(s * 0.15)}L${f(s * 0.85)} ${h}L${h} ${f(s * 0.85)}L${f(s * 0.15)} ${h}Z" fill="${fg}"/>`;
      break;
    case "circles":
      body = `<circle cx="${h}" cy="${h}" r="${f(s * 0.32)}" fill="none" stroke="${fg}" stroke-width="${sw * 2}"/>`;
      break;
  }
  const back = bg === "transparent" ? "" : `<rect width="${s}" height="${s}" fill="${bg}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">${back}${body}</svg>`;
}

/** CSS that tiles the SVG as a background (URL-encoded, no base64 needed). */
export function patternCss(svg: string, size: number): string {
  const enc = svg.replace(/"/g, "'").replace(/[<>#%{}]/g, (ch) => encodeURIComponent(ch));
  return `background-image: url("data:image/svg+xml,${enc}");\nbackground-size: ${size}px ${size}px;`;
}
