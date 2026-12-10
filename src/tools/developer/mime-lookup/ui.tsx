"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextInput } from "@/components/tool/Panels";
import { CopyButton } from "@/components/ui/CopyButton";

// extension(s), MIME type, Turkish, English
const M: [string, string, string, string][] = [
  ["html htm", "text/html", "Web sayfası", "Web page"], ["css", "text/css", "Stil dosyası", "Stylesheet"], ["js mjs", "text/javascript", "JavaScript", "JavaScript"],
  ["json", "application/json", "JSON verisi", "JSON data"], ["xml", "application/xml", "XML belgesi", "XML document"], ["txt", "text/plain", "Düz metin", "Plain text"],
  ["csv", "text/csv", "Virgülle ayrılmış veri", "Comma-separated values"], ["tsv", "text/tab-separated-values", "Sekmeyle ayrılmış veri", "Tab-separated values"],
  ["md", "text/markdown", "Markdown", "Markdown"], ["yaml yml", "application/yaml", "YAML", "YAML"], ["ics", "text/calendar", "Takvim etkinliği", "Calendar event"],
  ["vcf", "text/vcard", "Kişi kartı", "Contact card"], ["wasm", "application/wasm", "WebAssembly", "WebAssembly"], ["webmanifest", "application/manifest+json", "Web uygulaması bildirimi", "Web app manifest"],
  ["png", "image/png", "PNG resim", "PNG image"], ["jpg jpeg", "image/jpeg", "JPEG resim", "JPEG image"], ["gif", "image/gif", "GIF animasyon", "GIF image"],
  ["webp", "image/webp", "WebP resim", "WebP image"], ["avif", "image/avif", "AVIF resim", "AVIF image"], ["svg", "image/svg+xml", "Vektör çizim", "Vector graphic"],
  ["ico", "image/vnd.microsoft.icon", "Simge", "Icon"], ["bmp", "image/bmp", "Bitmap resim", "Bitmap image"], ["tif tiff", "image/tiff", "TIFF resim", "TIFF image"],
  ["heic", "image/heic", "iPhone fotoğrafı", "iPhone photo"], ["mp3", "audio/mpeg", "MP3 ses", "MP3 audio"], ["wav", "audio/wav", "WAV ses", "WAV audio"],
  ["ogg oga", "audio/ogg", "Ogg ses", "Ogg audio"], ["m4a", "audio/mp4", "M4A ses", "M4A audio"], ["flac", "audio/flac", "FLAC kayıpsız ses", "FLAC lossless audio"],
  ["aac", "audio/aac", "AAC ses", "AAC audio"], ["opus", "audio/opus", "Opus ses", "Opus audio"], ["mp4 m4v", "video/mp4", "MP4 video", "MP4 video"],
  ["webm", "video/webm", "WebM video", "WebM video"], ["mov", "video/quicktime", "QuickTime video", "QuickTime video"], ["mkv", "video/x-matroska", "Matroska video", "Matroska video"],
  ["avi", "video/x-msvideo", "AVI video", "AVI video"], ["pdf", "application/pdf", "PDF belgesi", "PDF document"], ["zip", "application/zip", "ZIP arşivi", "ZIP archive"],
  ["gz", "application/gzip", "Gzip arşivi", "Gzip archive"], ["tar", "application/x-tar", "Tar arşivi", "Tar archive"], ["7z", "application/x-7z-compressed", "7-Zip arşivi", "7-Zip archive"],
  ["rar", "application/vnd.rar", "RAR arşivi", "RAR archive"], ["doc", "application/msword", "Word (eski)", "Word (legacy)"],
  ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "Word belgesi", "Word document"],
  ["xls", "application/vnd.ms-excel", "Excel (eski)", "Excel (legacy)"], ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Excel tablosu", "Excel spreadsheet"],
  ["ppt", "application/vnd.ms-powerpoint", "PowerPoint (eski)", "PowerPoint (legacy)"], ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "PowerPoint sunusu", "PowerPoint presentation"],
  ["odt", "application/vnd.oasis.opendocument.text", "OpenDocument metin", "OpenDocument text"], ["ods", "application/vnd.oasis.opendocument.spreadsheet", "OpenDocument tablo", "OpenDocument spreadsheet"],
  ["rtf", "application/rtf", "Zengin metin", "Rich text"], ["epub", "application/epub+zip", "E-kitap", "E-book"], ["woff", "font/woff", "Web yazı tipi", "Web font"],
  ["woff2", "font/woff2", "Web yazı tipi 2", "Web font 2"], ["ttf", "font/ttf", "TrueType yazı tipi", "TrueType font"], ["otf", "font/otf", "OpenType yazı tipi", "OpenType font"],
  ["exe", "application/vnd.microsoft.portable-executable", "Windows programı", "Windows executable"], ["apk", "application/vnd.android.package-archive", "Android uygulaması", "Android app"],
  ["sql", "application/sql", "SQL betiği", "SQL script"], ["bin", "application/octet-stream", "Bilinmeyen ikili veri", "Unknown binary data"], ["eml", "message/rfc822", "E-posta", "Email message"],
  ["gpx", "application/gpx+xml", "GPS izi", "GPS track"], ["kml", "application/vnd.google-earth.kml+xml", "Google Earth haritası", "Google Earth map"], ["glb", "model/gltf-binary", "3B model", "3D model"],
];

export default function MimeLookup() {
  const tr = useI18n().locale === "tr";
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase().replace(/^\*?\./, "").replace(/^.*\.(\w+)$/, "$1");
  const list = M.filter(([e, m, a, b]) => !s || e.split(" ").some((x) => x.startsWith(s)) || m.includes(s) || (tr ? a : b).toLowerCase().includes(s));
  return (
    <div className="space-y-4">
      <TextInput label={tr ? "Uzantı, dosya adı ya da MIME türü (.webp, rapor.xlsx, video/…)" : "Extension, file name or MIME type (.webp, report.xlsx, video/…)"} value={q} onChange={setQ} />
      <div className="overflow-x-auto rounded-[12px] border-[1.5px] border-ink bg-chalk">
        <table className="w-full text-left text-sm">
          <thead className="text-graphite"><tr><th className="px-3 py-2">{tr ? "Uzantı" : "Extension"}</th><th className="px-3 py-2">MIME</th><th className="px-3 py-2">{tr ? "Açıklama" : "Description"}</th><th /></tr></thead>
          <tbody>
            {list.map(([e, m, a, b]) => (
              <tr key={m + e} className="border-t border-ink/15">
                <td className="px-3 py-1.5 font-mono">{e.split(" ").map((x) => "." + x).join(" ")}</td>
                <td className="px-3 py-1.5 font-mono break-all">{m}</td>
                <td className="px-3 py-1.5">{tr ? a : b}</td>
                <td className="px-2"><CopyButton compact text={m} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && <p className="text-graphite p-3">{tr ? "Bulunamadı. Bilinmeyen türler için genellikle application/octet-stream kullanılır." : "Not found. Unknown types usually use application/octet-stream."}</p>}
      </div>
    </div>
  );
}
