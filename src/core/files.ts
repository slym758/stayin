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
  "text/csv": "csv", "image/svg+xml": "svg", "image/gif": "gif", "image/bmp": "bmp",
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
