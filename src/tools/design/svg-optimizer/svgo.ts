export interface SvgOptions { precision: number; removeMeta: boolean; removeComments: boolean; removeEditor: boolean; collapse: boolean; removeDims: boolean }

export const SVG_DEFAULTS: SvgOptions = { precision: 2, removeMeta: true, removeComments: true, removeEditor: true, collapse: true, removeDims: false };

const EDITOR_NS = /\s+(?:xmlns:(?:sodipodi|inkscape|sketch|serif|figma|xlink(?=="http:\/\/www\.w3\.org\/1999\/xlink"(?![\s\S]*xlink:))|dc|cc|rdf)|(?:sodipodi|inkscape|sketch|serif|data-name|data-figma)[\w:-]*)="[^"]*"/g;

/** Light, dependency-free SVG clean-up: safe text transforms only. */
export function optimizeSvg(input: string, o: SvgOptions = SVG_DEFAULTS): string {
  let s = input.trim();
  if (!/<svg[\s>]/i.test(s)) throw new Error("NOT_SVG");
  s = s.replace(/<\?xml[\s\S]*?\?>/g, "").replace(/<!DOCTYPE[\s\S]*?>/gi, "");
  if (o.removeComments) s = s.replace(/<!--[\s\S]*?-->/g, "");
  if (o.removeMeta) s = s.replace(/<(metadata|title|desc)\b[\s\S]*?<\/\1>/gi, "").replace(/<(sodipodi:namedview|inkscape:\w+)\b[\s\S]*?(?:\/>|<\/\1>)/gi, "");
  if (o.removeEditor) s = s.replace(EDITOR_NS, "").replace(/\s+(?:id)="(?:Layer_\d+|Ebene_\d+|Calque_\d+|path\d+|g\d+|svg\d+|defs\d+|layer\d+)"/g, "");
  s = s.replace(/<(g|defs)\b[^>]*?>\s*<\/\1>/g, "").replace(/<(g|defs)\s*\/>/g, "");
  // numbers inside attribute values: round to the given precision
  s = s.replace(/="([^"]*)"/g, (_, v: string) => `="${v.replace(/-?\d*\.\d+(?:e-?\d+)?/gi, (n) => String(+(+n).toFixed(o.precision))).replace(/(\d)\s+-/g, "$1-")}"`);
  if (o.removeDims) s = s.replace(/(<svg\b[^>]*?)\s(?:width|height)="[^"]*"/g, "$1").replace(/(<svg\b[^>]*?)\s(?:width|height)="[^"]*"/g, "$1");
  if (o.collapse) s = s.replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").replace(/\s+\/>/g, "/>");
  return s.trim();
}
