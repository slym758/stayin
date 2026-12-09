import type { MimePattern } from "./types";

/** Broad groups used for filters and for long accept lists ("any image"). */
export type FormatKind = "image" | "pdf" | "text" | "data" | "archive" | "audio" | "video" | "any" | "none";

const SPECIFIC: Record<string, string> = {
  "application/pdf": "PDF",
  "image/jpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WebP",
  "image/gif": "GIF",
  "image/bmp": "BMP",
  "image/avif": "AVIF",
  "image/svg+xml": "SVG",
  "text/csv": "CSV",
  "application/json": "JSON",
  "application/zip": "ZIP",
  "application/x-zip-compressed": "ZIP",
  "audio/wav": "WAV",
  "video/mp4": "MP4",
  "video/webm": "WebM",
};

export function kindOf(mime: MimePattern): FormatKind {
  if (mime === "*/*") return "any";
  if (mime === "application/pdf") return "pdf";
  if (mime.includes("zip")) return "archive";
  if (mime === "text/csv" || mime === "application/json") return "data";
  const major = mime.split("/")[0];
  if (major === "image" || major === "audio" || major === "video" || major === "text") return major;
  return "any";
}

/** The kind that decides which filter a tool is listed under: its main input. */
export function primaryKind(accepts: MimePattern[]): FormatKind {
  return accepts.length ? kindOf(accepts[0]) : "none";
}

/**
 * Short labels for a list of formats: a few specific ones are named ("JPG, PNG"),
 * longer lists and wildcards collapse to their kind.
 */
export function formatLabels(list: MimePattern[], kindLabel: (k: FormatKind) => string, max = 3): string[] {
  const out: string[] = [];
  const kinds = new Map<FormatKind, MimePattern[]>();
  for (const m of list) {
    const k = kindOf(m);
    kinds.set(k, [...(kinds.get(k) ?? []), m]);
  }
  for (const [k, items] of kinds) {
    const named = items.map((m) => SPECIFIC[m]).filter(Boolean);
    if (named.length === items.length && named.length <= max) out.push(...new Set(named));
    else out.push(kindLabel(k));
  }
  return [...new Set(out)];
}
