export type Position = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

/** Bottom-left origin coordinates for a text box of width w and size `size` on a page. */
export function placeText(pos: Position, pageW: number, pageH: number, w: number, size: number, margin: number) {
  const [v, h] = pos.split("-") as ["top" | "bottom", "left" | "center" | "right"];
  const x = h === "left" ? margin : h === "right" ? pageW - margin - w : (pageW - w) / 2;
  const y = v === "top" ? pageH - margin - size : margin;
  return { x, y };
}

/** "{n} / {total}" → "3 / 12". */
export function pageLabel(template: string, n: number, total: number): string {
  return template.replace(/\{n\}/g, String(n)).replace(/\{total\}/g, String(total));
}
