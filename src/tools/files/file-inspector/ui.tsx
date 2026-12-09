"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "@/components/tool/Dropzone";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { digestHex } from "@/tools/security/hash-generator/hash";
import { extensionMismatch, sniff, type Sniffed } from "./sniff";

const copy = {
  tr: { name: "Ad", real: "Gerçek tür", unknown: "Tanınmadı (ikili veri)", declared: "Tarayıcının bildirdiği tür", size: "Boyut", bytes: "bayt", modified: "Son değişiklik", dims: "Boyutlar", duration: "Süre", head: "İlk baytlar", mismatch: "Uzantı içerikle uyuşmuyor. Bu dosya {real} biçiminde; adındaki uzantıya güvenme.", exe: "Bu bir program dosyası. Kaynağından emin değilsen açma.", other: "Başka dosya" },
  en: { name: "Name", real: "Real type", unknown: "Not recognised (binary data)", declared: "Type the browser reports", size: "Size", bytes: "bytes", modified: "Last modified", dims: "Dimensions", duration: "Duration", head: "First bytes", mismatch: "The extension does not match the content. This file is {real}; do not trust the name.", exe: "This is a program file. Do not open it unless you trust where it came from.", other: "Another file" },
};

interface Info { sniffed: Sniffed | null; head: string; sha: string; dims?: string; duration?: string }

async function inspect(file: File): Promise<Info> {
  const head = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
  const sniffed = sniff(head);
  const sha = await digestHex(await file.arrayBuffer(), "SHA-256");
  const info: Info = { sniffed, sha, head: Array.from(head.slice(0, 16), (x) => x.toString(16).padStart(2, "0")).join(" ") };
  const kind = sniffed?.type.split("/")[0];
  if (kind === "image" && sniffed?.type !== "image/heic") {
    try {
      const bmp = await createImageBitmap(file);
      info.dims = `${bmp.width} × ${bmp.height} px`;
      bmp.close();
    } catch { /* undecodable */ }
  }
  if (kind === "audio" || kind === "video") {
    const url = URL.createObjectURL(file);
    const el = document.createElement(kind);
    el.preload = "metadata";
    el.src = url;
    await new Promise<void>((r) => { el.onloadedmetadata = () => r(); el.onerror = () => r(); });
    if (Number.isFinite(el.duration)) {
      const s = Math.round(el.duration);
      info.duration = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    }
    if (el instanceof HTMLVideoElement && el.videoWidth) info.dims = `${el.videoWidth} × ${el.videoHeight} px`;
    URL.revokeObjectURL(url);
  }
  return info;
}

export default function FileInspector() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [file, setFile] = useState<File | null>(null);
  const [info, setInfo] = useState<Info | null>(null);
  useEffect(() => {
    let live = true;
    if (file) void inspect(file).then((i) => live && setInfo(i));
    return () => { live = false; };
  }, [file]);

  if (!file) return <Dropzone accepts={["*/*"]} onFiles={(f) => { setInfo(null); setFile(f[0]); }} />;

  const mismatch = info && extensionMismatch(file.name, info.sniffed);
  const exe = info?.sniffed?.type === "application/vnd.microsoft.portable-executable";
  const rows: [string, string | undefined][] = [
    [c.name, file.name],
    [c.real, info ? (info.sniffed ? `${info.sniffed.label} · ${info.sniffed.type}` : c.unknown) : "…"],
    [c.declared, file.type || "—"],
    [c.size, `${formatBytes(file.size, locale)} (${file.size.toLocaleString(locale)} ${c.bytes})`],
    [c.modified, file.lastModified ? new Date(file.lastModified).toLocaleString(locale) : "—"],
    [c.dims, info?.dims],
    [c.duration, info?.duration],
    [c.head, info?.head],
  ];
  return (
    <div className="space-y-4">
      {(mismatch || exe) && (
        <p role="alert" className="text-danger flex items-start gap-2 rounded-[12px] border-[1.5px] border-current p-3 text-sm font-medium">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          {exe ? c.exe : c.mismatch.replace("{real}", info!.sniffed!.label)}
        </p>
      )}
      <dl className="bg-chalk border-ink divide-line divide-y rounded-[12px] border-[1.5px]">
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="grid gap-1 p-3 sm:grid-cols-[200px_1fr]">
            <dt className="text-graphite text-sm">{k}</dt>
            <dd className={`text-sm break-all ${k === c.head ? "font-mono" : "font-medium"}`}>{v}</dd>
          </div>
        ))}
        <div className="grid items-center gap-1 p-3 sm:grid-cols-[200px_1fr_auto]">
          <dt className="text-graphite text-sm">SHA-256</dt>
          <dd className="font-mono text-sm break-all">{info?.sha ?? "…"}</dd>
          <CopyButton text={info?.sha ?? ""} />
        </div>
      </dl>
      <Button onClick={() => { setFile(null); setInfo(null); }}>{c.other}</Button>
    </div>
  );
}
