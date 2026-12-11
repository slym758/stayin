"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Choice } from "@/components/tool/controls";
import { ErrorNote, Output, TextArea } from "@/components/tool/Panels";
import { BadFormat, decryptText, encryptText } from "../_lib/aes";

export default function TextEncrypt() {
  const tr = useI18n().locale === "tr";
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [input, setInput] = useState("");
  const [pw, setPw] = useState(""), [pw2, setPw2] = useState("");
  const [show, setShow] = useState(false);
  const [out, setOut] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const mismatch = mode === "enc" && pw2 !== "" && pw !== pw2;

  const run = async () => {
    setErr(""); setOut(""); setBusy(true);
    try {
      setOut(mode === "enc" ? await encryptText(input, pw) : await decryptText(input, pw));
    } catch (e) {
      setErr(e instanceof BadFormat ? (tr ? "Bu metin Stayin ile şifrelenmiş görünmüyor ya da eksik kopyalanmış." : "This doesn't look like text encrypted with Stayin, or it was copied incompletely.") : (tr ? "Parola yanlış ya da şifreli metin değiştirilmiş." : "Wrong password, or the encrypted text was altered."));
    } finally { setBusy(false); }
  };
  const pwInput = (v: string, set: (s: string) => void, label: string) => (
    <label className="block text-sm font-medium">{label}
      <div className="mt-1 flex items-center rounded-[14px] border border-ink bg-paper pe-1">
        <input type={show ? "text" : "password"} autoComplete="new-password" value={v} onChange={(e) => set(e.currentTarget.value)} className="h-10 min-w-0 flex-1 bg-transparent px-3 outline-none" />
        <button type="button" aria-label={show ? (tr ? "Gizle" : "Hide") : (tr ? "Göster" : "Show")} onClick={() => setShow(!show)} className="grid size-8 place-items-center rounded-md hover:bg-hover">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
      </div>
    </label>
  );

  return (
    <div className="space-y-4">
      <Choice label={tr ? "İşlem" : "Mode"} value={mode} onChange={(m) => { setMode(m); setOut(""); setErr(""); }} options={[{ value: "enc", label: tr ? "Şifrele" : "Encrypt" }, { value: "dec", label: tr ? "Şifreyi çöz" : "Decrypt" }]} />
      <TextArea label={mode === "enc" ? (tr ? "Gizlenecek metin" : "Text to protect") : (tr ? "Şifreli metin" : "Encrypted text")} value={input} onChange={setInput} rows={6} mono={mode === "dec"} />
      <div className="grid gap-3 sm:grid-cols-2">
        {pwInput(pw, setPw, tr ? "Parola" : "Password")}
        {mode === "enc" && pwInput(pw2, setPw2, tr ? "Parola (tekrar)" : "Confirm password")}
      </div>
      {mismatch && <p className="text-danger text-sm">{tr ? "Parolalar eşleşmiyor." : "Passwords don't match."}</p>}
      <button type="button" disabled={!input || !pw || mismatch || (mode === "enc" && !pw2) || busy} onClick={() => void run()} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)] disabled:opacity-40">{busy ? "…" : mode === "enc" ? (tr ? "Şifrele" : "Encrypt") : (tr ? "Çöz" : "Decrypt")}</button>
      {err && <ErrorNote>{err}</ErrorNote>}
      {out && <Output label={mode === "enc" ? (tr ? "Şifreli metin (paylaşmak için kopyala)" : "Encrypted text (copy to share)") : (tr ? "Çözülen metin" : "Decrypted text")} value={out} rows={6} />}
      <p className="text-graphite text-sm">{tr ? "AES-256-GCM kullanılır; anahtar parolandan PBKDF2-SHA256 ile 600.000 turda türetilir. Parolayı şifreli metinle aynı kanaldan gönderme. Parolayı unutursan metin geri alınamaz." : "Uses AES-256-GCM with a key derived from your password by PBKDF2-SHA256 (600,000 rounds). Don't send the password through the same channel as the text. A forgotten password cannot be recovered."}</p>
    </div>
  );
}
