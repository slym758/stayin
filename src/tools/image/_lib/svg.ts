/** Intrinsic size of an SVG from its root width/height, falling back to the viewBox. */
export function svgSize(text: string): { width: number; height: number } {
  const root = /<svg\b[^>]*>/i.exec(text)?.[0] ?? "";
  const attr = (name: string) => new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`, "i").exec(root)?.[1];
  const num = (v?: string) => (v && !v.trim().endsWith("%") ? parseFloat(v) : NaN);
  let width = num(attr("width"));
  let height = num(attr("height"));
  const vb = attr("viewBox")?.trim().split(/[\s,]+/).map(Number);
  if (vb && vb.length === 4 && vb[2] > 0 && vb[3] > 0) {
    if (!(width > 0) && !(height > 0)) [width, height] = [vb[2], vb[3]];
    else if (!(width > 0)) width = (height * vb[2]) / vb[3];
    else if (!(height > 0)) height = (width * vb[3]) / vb[2];
  }
  return { width: width > 0 ? width : 300, height: height > 0 ? height : 150 };
}

/** Give the root element an explicit size so every browser rasterises it the same way. */
export function withSize(text: string, width: number, height: number): string {
  return text.replace(/<svg\b([^>]*)>/i, (_, attrs: string) => {
    const rest = attrs.replace(/\s(width|height)\s*=\s*["'][^"']*["']/gi, "");
    return `<svg${rest} width="${width}" height="${height}">`;
  });
}
