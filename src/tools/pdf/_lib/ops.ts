/** Page-level PDF operations on pdf-lib documents. All functions are pure: they return a new document or mutate only `doc`. */

import { degrees, PDFDict, PDFDocument, PDFName, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { parseRanges } from "./ranges";

export const MM = 72 / 25.4;
export const SHEETS: Record<"A3" | "A4" | "A5" | "Letter" | "Legal", [number, number]> = { A3: [841.89, 1190.55], A4: [595.28, 841.89], A5: [419.53, 595.28], Letter: [612, 792], Legal: [612, 1008] };
export type Sheet = keyof typeof SHEETS;

/** Flatten "1-3, 5" to unique, ordered 0-based indices. */
export function pick(input: string, total: number): number[] {
  return [...new Set(parseRanges(input, total).flat())].sort((a, b) => a - b);
}

export async function copyPages(src: PDFDocument, indices: number[]): Promise<PDFDocument> {
  const doc = await PDFDocument.create();
  for (const p of await doc.copyPages(src, indices)) doc.addPage(p);
  return doc;
}

export const extractPages = (src: PDFDocument, ranges: string) => copyPages(src, pick(ranges, src.getPageCount()));

export async function deletePages(src: PDFDocument, ranges: string): Promise<PDFDocument> {
  const drop = new Set(pick(ranges, src.getPageCount()));
  const keep = src.getPageIndices().filter((i) => !drop.has(i));
  if (!keep.length) throw new Error("PDF_ALL_PAGES");
  return copyPages(src, keep);
}

export const reversePages = (src: PDFDocument) => copyPages(src, src.getPageIndices().reverse());

export function duplicatePages(src: PDFDocument, times: number, mode: "each" | "whole"): Promise<PDFDocument> {
  const idx = src.getPageIndices();
  const order = mode === "each" ? idx.flatMap((i) => Array(times).fill(i)) : Array.from({ length: times }, () => idx).flat();
  return copyPages(src, order);
}

export const oddEven = (src: PDFDocument, which: "odd" | "even") => copyPages(src, src.getPageIndices().filter((i) => (which === "odd" ? i % 2 === 0 : i % 2 === 1)));

/** A1 B1 A2 B2 … — for double-sided scans made as two stacks; the back stack is often reversed. */
export async function interleave(a: PDFDocument, b: PDFDocument, reverseB: boolean): Promise<PDFDocument> {
  const doc = await PDFDocument.create();
  const pa = await doc.copyPages(a, a.getPageIndices());
  let pb = await doc.copyPages(b, b.getPageIndices());
  if (reverseB) pb = pb.reverse();
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    if (pa[i]) doc.addPage(pa[i]);
    if (pb[i]) doc.addPage(pb[i]);
  }
  return doc;
}

/** Visible page size, honouring /Rotate. */
function visibleSize(p: PDFPage): [number, number] {
  const { width, height } = p.getSize();
  const r = ((p.getRotation().angle % 360) + 360) % 360;
  return r === 90 || r === 270 ? [height, width] : [width, height];
}

/** Draw `page` (embedded) fitted into a box, centred, keeping proportions. */
async function placeInto(target: PDFPage, doc: PDFDocument, src: PDFPage, box: { x: number; y: number; w: number; h: number }, border = false) {
  const emb = await doc.embedPage(src);
  const [sw, sh] = [emb.width, emb.height];
  const s = Math.min(box.w / sw, box.h / sh);
  const w = sw * s, h = sh * s;
  target.drawPage(emb, { x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, width: w, height: h });
  if (border) target.drawRectangle({ x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, width: w, height: h, borderColor: rgb(0.75, 0.75, 0.75), borderWidth: 0.5 });
}

export const GRID: Record<number, [number, number]> = { 2: [2, 1], 4: [2, 2], 6: [3, 2], 8: [4, 2], 9: [3, 3], 16: [4, 4] };

/** Several pages per sheet, left-to-right then top-to-bottom. */
export async function nUp(src: PDFDocument, n: number, sheet: Sheet, border: boolean): Promise<PDFDocument> {
  const doc = await PDFDocument.create();
  const [cols, rows] = GRID[n];
  const [pw, ph] = visibleSize(src.getPage(0));
  // landscape sheet when cells would otherwise be squashed (2-up of portrait pages, etc.)
  let [W, H] = SHEETS[sheet];
  const fitPortrait = Math.min(W / cols / pw, H / rows / ph), fitLandscape = Math.min(H / cols / pw, W / rows / ph);
  if (fitLandscape > fitPortrait) [W, H] = [H, W];
  const margin = 18, gap = 8;
  const cw = (W - 2 * margin - gap * (cols - 1)) / cols, ch = (H - 2 * margin - gap * (rows - 1)) / rows;
  const pages = src.getPages();
  for (let i = 0; i < pages.length; i += n) {
    const sheetPage = doc.addPage([W, H]);
    for (let k = 0; k < n && i + k < pages.length; k++) {
      const c = k % cols, r = Math.floor(k / cols);
      await placeInto(sheetPage, doc, pages[i + k], { x: margin + c * (cw + gap), y: H - margin - (r + 1) * ch - r * gap, w: cw, h: ch }, border);
    }
  }
  return doc;
}

/** Saddle-stitch order for a booklet with `n` pages (padded to a multiple of 4). Each sheet side holds [left, right]. */
export function bookletOrder(n: number): [number, number][] {
  const total = Math.ceil(n / 4) * 4;
  const out: [number, number][] = [];
  for (let i = 0; i < total / 2; i += 2) {
    out.push([total - 1 - i, i]); // front: last, first
    out.push([i + 1, total - 2 - i]); // back: second, second-to-last
  }
  return out;
}

export async function booklet(src: PDFDocument, sheet: Sheet): Promise<PDFDocument> {
  const doc = await PDFDocument.create();
  const [a, b] = SHEETS[sheet];
  const W = Math.max(a, b), H = Math.min(a, b);
  const pages = src.getPages();
  for (const [l, r] of bookletOrder(pages.length)) {
    const s = doc.addPage([W, H]);
    if (pages[l]) await placeInto(s, doc, pages[l], { x: 0, y: 0, w: W / 2, h: H });
    if (pages[r]) await placeInto(s, doc, pages[r], { x: W / 2, y: 0, w: W / 2, h: H });
  }
  return doc;
}

/** Trim by setting the crop box (content outside stays in the file but is hidden). Margins in mm: top, right, bottom, left. */
export function cropPages(doc: PDFDocument, [t, r, b, l]: number[], ranges = ""): PDFDocument {
  const which = new Set(pick(ranges, doc.getPageCount()));
  doc.getPages().forEach((p, i) => {
    if (!which.has(i)) return;
    const box = p.getCropBox();
    const w = box.width - (l + r) * MM, h = box.height - (t + b) * MM;
    if (w < 36 || h < 36) throw new Error("PDF_CROP_TOO_MUCH");
    p.setCropBox(box.x + l * MM, box.y + b * MM, w, h);
    p.setTrimBox(box.x + l * MM, box.y + b * MM, w, h);
  });
  return doc;
}

/** Put every page on a standard sheet, scaled to fit and centred. */
export async function resizePages(src: PDFDocument, sheet: Sheet, orientation: "auto" | "portrait" | "landscape"): Promise<PDFDocument> {
  const doc = await PDFDocument.create();
  for (const p of src.getPages()) {
    const [pw, ph] = visibleSize(p);
    let [W, H] = SHEETS[sheet];
    if (orientation === "landscape" || (orientation === "auto" && pw > ph)) [W, H] = [H, W];
    await placeInto(doc.addPage([W, H]), doc, p, { x: 0, y: 0, w: W, h: H });
  }
  return doc;
}

/** Add white space around each page (mm), e.g. for binding or notes. */
export async function addMargins(src: PDFDocument, [t, r, b, l]: number[]): Promise<PDFDocument> {
  const doc = await PDFDocument.create();
  for (const p of src.getPages()) {
    const emb = await doc.embedPage(p);
    const page = doc.addPage([emb.width + (l + r) * MM, emb.height + (t + b) * MM]);
    page.drawPage(emb, { x: l * MM, y: b * MM });
  }
  return doc;
}

export interface Stamp { text: string; position: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"; size: number }

/** Replace {n} {total} {date} {file} tokens. */
export const fillTokens = (tpl: string, n: number, total: number, date: string, file: string) =>
  tpl.replace(/\{n\}/g, String(n)).replace(/\{total\}/g, String(total)).replace(/\{date\}/g, date).replace(/\{file\}/g, file);

/** Draw text stamps on every page in the visible (rotation-aware) frame. */
export function stampPages(doc: PDFDocument, font: PDFFont, stamps: (Stamp & { text: string })[], label: (i: number, total: number) => (s: string) => string, skip = new Set<number>()) {
  const pages = doc.getPages();
  pages.forEach((page, i) => {
    if (skip.has(i)) return;
    const { width, height } = page.getSize();
    const angle = ((page.getRotation().angle % 360) + 360) % 360;
    const [vw, vh] = angle === 90 || angle === 270 ? [height, width] : [width, height];
    for (const s of stamps) {
      const text = label(i, pages.length)(s.text);
      if (!text.trim()) continue;
      const w = font.widthOfTextAtSize(text, s.size), m = Math.max(20, s.size * 2.2);
      const [v, h] = s.position.split("-");
      const x = h === "left" ? m : h === "right" ? vw - m - w : (vw - w) / 2;
      const y = v === "top" ? vh - m - s.size * 0.8 : m;
      const [px, py] = { 0: [x, y], 90: [width - y, x], 180: [width - x, height - y], 270: [y, height - x] }[angle as 0 | 90 | 180 | 270] ?? [x, y];
      page.drawText(text, { x: px, y: py, size: s.size, font, color: rgb(0.15, 0.15, 0.15), rotate: degrees(angle) });
    }
  });
}

/** "ABC" + 000123 style Bates labels. */
export const batesLabel = (prefix: string, n: number, digits: number, suffix = "") => `${prefix}${String(n).padStart(digits, "0")}${suffix}`;

export interface Meta { title: string; author: string; subject: string; keywords: string; creator: string; producer: string; created: string; modified: string }

export function readMeta(doc: PDFDocument): Meta {
  const d = (x?: Date) => (x ? x.toISOString().slice(0, 16).replace("T", " ") : "");
  return { title: doc.getTitle() ?? "", author: doc.getAuthor() ?? "", subject: doc.getSubject() ?? "", keywords: doc.getKeywords() ?? "", creator: doc.getCreator() ?? "", producer: doc.getProducer() ?? "", created: d(doc.getCreationDate()), modified: d(doc.getModificationDate()) };
}

/** Remove the Info dictionary values and the XMP metadata stream. */
export function stripMeta(doc: PDFDocument): PDFDocument {
  doc.setTitle(""); doc.setAuthor(""); doc.setSubject(""); doc.setKeywords([]); doc.setCreator(""); doc.setProducer("");
  const epoch = new Date(0);
  doc.setCreationDate(epoch); doc.setModificationDate(epoch);
  const info = doc.context.lookup(doc.context.trailerInfo.Info, PDFDict);
  for (const k of ["Title", "Author", "Subject", "Keywords", "Creator", "Producer", "CreationDate", "ModDate"]) info.delete(PDFName.of(k));
  doc.catalog.delete(PDFName.of("Metadata"));
  return doc;
}
