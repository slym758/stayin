/** What a file really is, judged from its first bytes rather than its name. */
export interface Sniffed {
  type: string;
  label: string;
  ext: string[];
}

const SIGNATURES: { bytes: (number | null)[]; offset?: number; type: string; label: string; ext: string[] }[] = [
  { bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], type: "image/png", label: "PNG", ext: ["png"] },
  { bytes: [0xff, 0xd8, 0xff], type: "image/jpeg", label: "JPEG", ext: ["jpg", "jpeg"] },
  { bytes: [0x47, 0x49, 0x46, 0x38], type: "image/gif", label: "GIF", ext: ["gif"] },
  { bytes: [0x52, 0x49, 0x46, 0x46, null, null, null, null, 0x57, 0x45, 0x42, 0x50], type: "image/webp", label: "WebP", ext: ["webp"] },
  { bytes: [0x52, 0x49, 0x46, 0x46, null, null, null, null, 0x57, 0x41, 0x56, 0x45], type: "audio/wav", label: "WAV", ext: ["wav"] },
  { bytes: [0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66], offset: 4, type: "image/avif", label: "AVIF", ext: ["avif"] },
  { bytes: [0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63], offset: 4, type: "image/heic", label: "HEIC", ext: ["heic", "heif"] },
  { bytes: [0x66, 0x74, 0x79, 0x70, 0x71, 0x74], offset: 4, type: "video/quicktime", label: "QuickTime MOV", ext: ["mov"] },
  { bytes: [0x66, 0x74, 0x79, 0x70, 0x4d, 0x34, 0x41], offset: 4, type: "audio/mp4", label: "M4A", ext: ["m4a"] },
  { bytes: [0x66, 0x74, 0x79, 0x70], offset: 4, type: "video/mp4", label: "MP4", ext: ["mp4", "m4v"] },
  { bytes: [0x42, 0x4d], type: "image/bmp", label: "BMP", ext: ["bmp"] },
  { bytes: [0x25, 0x50, 0x44, 0x46, 0x2d], type: "application/pdf", label: "PDF", ext: ["pdf"] },
  { bytes: [0x50, 0x4b, 0x03, 0x04], type: "application/zip", label: "ZIP", ext: ["zip", "docx", "xlsx", "pptx", "odt", "epub", "jar", "apk"] },
  { bytes: [0x50, 0x4b, 0x05, 0x06], type: "application/zip", label: "ZIP", ext: ["zip"] },
  { bytes: [0x52, 0x61, 0x72, 0x21, 0x1a, 0x07], type: "application/vnd.rar", label: "RAR", ext: ["rar"] },
  { bytes: [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c], type: "application/x-7z-compressed", label: "7-Zip", ext: ["7z"] },
  { bytes: [0x1f, 0x8b], type: "application/gzip", label: "GZIP", ext: ["gz", "tgz"] },
  { bytes: [0x49, 0x44, 0x33], type: "audio/mpeg", label: "MP3", ext: ["mp3"] },
  { bytes: [0xff, 0xfb], type: "audio/mpeg", label: "MP3", ext: ["mp3"] },
  { bytes: [0x4f, 0x67, 0x67, 0x53], type: "audio/ogg", label: "OGG", ext: ["ogg", "oga", "opus"] },
  { bytes: [0x66, 0x4c, 0x61, 0x43], type: "audio/flac", label: "FLAC", ext: ["flac"] },
  { bytes: [0x1a, 0x45, 0xdf, 0xa3], type: "video/webm", label: "WebM / MKV", ext: ["webm", "mkv"] },
  { bytes: [0x4d, 0x5a], type: "application/vnd.microsoft.portable-executable", label: "Windows EXE/DLL", ext: ["exe", "dll", "msi"] },
  { bytes: [0x7f, 0x45, 0x4c, 0x46], type: "application/x-elf", label: "Linux ELF", ext: [] },
  { bytes: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1], type: "application/x-ole-storage", label: "Office 97-2003 (DOC/XLS/PPT)", ext: ["doc", "xls", "ppt", "msg"] },
  { bytes: [0x77, 0x4f, 0x46, 0x32], type: "font/woff2", label: "WOFF2", ext: ["woff2"] },
  { bytes: [0x3c, 0x3f, 0x78, 0x6d, 0x6c], type: "application/xml", label: "XML", ext: ["xml", "svg"] },
];

export function sniff(head: Uint8Array): Sniffed | null {
  for (const s of SIGNATURES) {
    const at = s.offset ?? 0;
    if (head.length < at + s.bytes.length) continue;
    if (s.bytes.every((b, i) => b === null || head[at + i] === b)) return { type: s.type, label: s.label, ext: s.ext };
  }
  // Plain text: decodes as UTF-8 and has no control bytes besides tab/newline.
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(head);
    if (!/[\x00-\x08\x0e-\x1f]/.test(text)) {
      const t = text.trimStart();
      if (t.startsWith("<svg") || (t.startsWith("<?xml") && t.includes("<svg"))) return { type: "image/svg+xml", label: "SVG", ext: ["svg"] };
      if (/^[[{]/.test(t)) return { type: "application/json", label: "JSON / text", ext: ["json", "txt"] };
      if (/^<(!doctype html|html)/i.test(t)) return { type: "text/html", label: "HTML", ext: ["html", "htm"] };
      return { type: "text/plain", label: "Text", ext: ["txt", "csv", "md", "json", "js", "ts", "css", "log"] };
    }
  } catch {
    /* binary */
  }
  return null;
}

/** True when the file name's extension disagrees with what the bytes say. */
export function extensionMismatch(name: string, s: Sniffed | null): boolean {
  if (!s || !s.ext.length) return false;
  const ext = name.includes(".") ? name.split(".").pop()!.toLowerCase() : "";
  return !s.ext.includes(ext);
}
