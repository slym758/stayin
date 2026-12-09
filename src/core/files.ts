import type { Locale } from "@/i18n/config";

export function formatBytes(bytes: number, locale: Locale): string {
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }
  const digits = i === 0 || value >= 100 ? 0 : 1;
  return `${value.toLocaleString(locale, { maximumFractionDigits: digits })} ${units[i]}`;
}

const EXT: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif",
  "application/json": "json", "text/plain": "txt", "application/pdf": "pdf",
  "application/zip": "zip", "audio/wav": "wav", "video/webm": "webm", "video/mp4": "mp4",
  "text/csv": "csv", "image/svg+xml": "svg", "image/gif": "gif", "image/bmp": "bmp",
  "image/x-icon": "ico", "text/css": "css", "text/html": "html", "application/manifest+json": "webmanifest",
};

export function extensionFor(type: string): string {
  return EXT[type] ?? "bin";
}

/** "photo.heic" + "image/webp" → "photo.webp"; adds a suffix when given. */
export function renameFor(name: string, type: string, suffix = ""): string {
  const base = name.replace(/\.[^./\\]+$/, "") || "file";
  return `${base}${suffix}.${extensionFor(type)}`;
}

export function textFile(text: string, name: string, type = "text/plain"): File {
  return new File([text], name, { type });
}

/** Start a download of a Blob in the browser. */
export function downloadFile(file: Blob, name: string): void {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

const TYPE_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", avif: "image/avif", svg: "image/svg+xml", bmp: "image/bmp", ico: "image/x-icon", css: "text/css",
  pdf: "application/pdf", json: "application/json", txt: "text/plain", md: "text/markdown", csv: "text/csv", html: "text/html", xml: "application/xml",
  zip: "application/zip", mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", m4a: "audio/mp4", mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime",
};

/** Best-guess MIME type from a file name, for files that arrive without one (e.g. from a ZIP). */
export function typeFromName(name: string): string {
  return TYPE_BY_EXT[name.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
}
