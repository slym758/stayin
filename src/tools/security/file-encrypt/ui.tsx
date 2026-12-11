"use client";

import { useState } from "react";
import { FileLock2, FileKey2 } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { downloadFile, formatBytes } from "@/core/files";
import { ErrorNote } from "@/components/tool/Panels";
import { BadFormat, decryptBytes, encryptBytes, isEncrypted } from "../_lib/aes";

/** The original name travels inside the encrypted payload: [u16 name length][name][file bytes]. */
function pack(name: string, data: Uint8Array): Uint8Array {
  const n = new TextEncoder().encode(name).slice(0, 65535);
  const out = new Uint8Array(2 + n.length + data.length);
  out[0] = n.length >> 8; out[1] = n.length & 255; out.set(n, 2); out.set(data, 2 + n.length);
  return out;
}
function unpack(b: Uint8Array): { name: string; data: Uint8Array } {
  const len = (b[0] << 8) | b[1];
  return { name: new TextDecoder().decode(b.subarray(2, 2 + len)) || "file", data: b.subarray(2 + len) };
}

export default function FileEncrypt() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [file, setFile] = useState<{ f: File; bytes: Uint8Array; enc: boolean } | null>(null);
  const [pw, setPw] = useState(""), [pw2, setPw2] = useState("");
  const [err, setErr] = useState(""), [done, setDone] = useState(""), [busy, setBusy] = useState(false);

  const pick = async (f: File) => {
    setErr(""); setDone("");
    if (f.size > 1024 ** 3) { setErr(tr ? "1 GB'tan büyük dosyalar desteklenmiyor." : "Files over 1 GB aren't supported."); return; }
    const bytes = new Uint8Array(await f.arrayBuffer());
    setFile({ f, bytes, enc: isEncrypted(bytes) });
  };
  const run = async () => {
    if (!file) return;
    setErr(""); setDone(""); setBusy(true);
    try {
      if (file.enc) {
        const { name, data } = unpack(await decryptBytes(file.bytes, pw));
        downloadFile(new Blob([data as BlobPart]), name);
        setDone(tr ? `Çözüldü: ${name}` : `Decrypted: ${name}`);
      } else {
        const out = await encryptBytes(pack(file.f.name, file.bytes), pw);
        downloadFile(new Blob([out as BlobPart], { type: "application/octet-stream" }), `${file.f.name}.stayin`);
        setDone(tr ? `Şifrelendi: ${file.f.name}.stayin` : `Encrypted: ${file.f.name}.stayin`);
      }
    } catch (e) {
      setErr(e instanceof BadFormat ? (tr ? "Dosya tanınmadı." : "File not recognized.") : (tr ? "Parola yanlış ya da dosya bozulmuş." : "Wrong password or the file is damaged."));
    } finally { setBusy(false); }
  };
  const mismatch = file && !file.enc && pw2 !== "" && pw !== pw2;

  return (
    <div className="space-y-4">
      <label className="grid cursor-pointer place-items-center gap-2 rounded-[14px] border border-dashed border-ink/50 bg-chalk p-8 text-center hover:bg-hover"
        onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) void pick(f); }}>
        {file ? (file.enc ? <FileKey2 size={36} aria-hidden /> : <FileLock2 size={36} aria-hidden />) : <FileLock2 size={36} aria-hidden className="opacity-50" />}
        <span className="font-medium">{file ? `${file.f.name} · ${formatBytes(file.f.size, locale)}` : (tr ? "Dosyayı bırak ya da seç" : "Drop or choose a file")}</span>
        {file && <span className="text-sm">{file.enc ? (tr ? "Şifreli Stayin dosyası: çözmek için parolayı gir" : "Encrypted Stayin file: enter the password to decrypt") : (tr ? "Şifrelemek için bir parola belirle" : "Set a password to encrypt it")}</span>}
        <input type="file" className="sr-only" onChange={(e) => { const f = e.currentTarget.files?.[0]; if (f) void pick(f); e.currentTarget.value = ""; }} />
      </label>
      {file && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">{tr ? "Parola" : "Password"}<input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.currentTarget.value)} className="mt-1 h-10 w-full rounded-[14px] border border-ink bg-paper px-3" /></label>
            {!file.enc && <label className="text-sm font-medium">{tr ? "Parola (tekrar)" : "Confirm password"}<input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.currentTarget.value)} className="mt-1 h-10 w-full rounded-[14px] border border-ink bg-paper px-3" /></label>}
          </div>
          {mismatch && <p className="text-danger text-sm">{tr ? "Parolalar eşleşmiyor." : "Passwords don't match."}</p>}
          <button type="button" disabled={!pw || busy || !!mismatch || (!file.enc && !pw2)} onClick={() => void run()} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)] disabled:opacity-40">{busy ? "…" : file.enc ? (tr ? "Çöz ve indir" : "Decrypt & download") : (tr ? "Şifrele ve indir" : "Encrypt & download")}</button>
        </>
      )}
      {err && <ErrorNote>{err}</ErrorNote>}
      {done && <p className="text-ok font-medium" aria-live="polite">✓ {done}</p>}
      <p className="text-graphite text-sm">{tr ? "Her türlü dosya (belge, fotoğraf, ZIP) AES-256-GCM ile şifrelenip .stayin uzantısıyla indirilir; dosya adı da şifrenin içinde saklanır. Çözmek için aynı sayfaya geri yükleyip parolayı girmen yeterli. Dosya cihazından hiç çıkmaz." : "Any file (documents, photos, ZIPs) is encrypted with AES-256-GCM and downloaded as .stayin; the original name is stored inside the encryption. To decrypt, load it here again and enter the password. The file never leaves your device."}</p>
    </div>
  );
}
