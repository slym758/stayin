"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { randomBytes, randomString } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice, Slider, TextField } from "@/components/tool/controls";
import { Stats } from "@/components/tool/Panels";

type Fmt = "alnum" | "alpha" | "lower" | "num" | "hex" | "base64" | "base64url" | "custom";
const ALPHA: Record<string, string> = {
  alnum: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  alpha: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  lower: "abcdefghijklmnopqrstuvwxyz0123456789",
  num: "0123456789",
};
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b));

export default function RandomStringTool() {
  const tr = useI18n().locale === "tr";
  const [fmt, setFmt] = useState<Fmt>("alnum");
  const [len, setLen] = useState(32);
  const [count, setCount] = useState(5);
  const [custom, setCustom] = useState("ABCDEFGHJKMNPQRSTUVWXYZ23456789");
  const [seed, setSeed] = useState(0);
  const bytes = fmt === "hex" || fmt === "base64" || fmt === "base64url";

  const { list, bits } = useMemo(() => {
    void seed;
    const one = () => {
      if (fmt === "hex") return Array.from(randomBytes(len), (x) => x.toString(16).padStart(2, "0")).join("");
      if (fmt === "base64") return b64(randomBytes(len));
      if (fmt === "base64url") return b64(randomBytes(len)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      const a = fmt === "custom" ? [...new Set(Array.from(custom))].join("") : ALPHA[fmt];
      return a.length < 2 ? "" : randomString(len, a);
    };
    const alpha = fmt === "custom" ? new Set(Array.from(custom)).size : bytes ? 256 : ALPHA[fmt].length;
    return { list: Array.from({ length: count }, one), bits: bytes ? len * 8 : len * Math.log2(Math.max(alpha, 1)) };
  }, [fmt, len, count, custom, seed, bytes]);

  return (
    <div className="space-y-5">
      <Choice label={tr ? "Biçim" : "Format"} value={fmt} onChange={setFmt} options={[
        { value: "alnum", label: "A-Z a-z 0-9" }, { value: "alpha", label: "A-Z a-z" }, { value: "lower", label: "a-z 0-9" }, { value: "num", label: "0-9" },
        { value: "hex", label: "Hex" }, { value: "base64", label: "Base64" }, { value: "base64url", label: "Base64URL" }, { value: "custom", label: tr ? "Özel" : "Custom" },
      ]} />
      {fmt === "custom" && <TextField label={tr ? "Kullanılacak karakterler" : "Characters to use"} mono value={custom} onChange={setCustom} hint={tr ? "Varsayılan set, karışan 0/O ve 1/I/l harflerini dışarıda bırakır." : "The default set leaves out look-alikes such as 0/O and 1/I/l."} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Slider label={bytes ? (tr ? "Bayt sayısı" : "Bytes") : (tr ? "Uzunluk" : "Length")} value={len} min={4} max={bytes ? 128 : 256} onChange={setLen} display={(v) => (bytes ? `${v} B` : String(v))} />
        <Slider label={tr ? "Adet" : "Count"} value={count} min={1} max={50} onChange={setCount} />
      </div>
      <Stats items={[[tr ? "Entropi" : "Entropy", `${Math.round(bits)} bit`], [tr ? "Karakter" : "Characters", String(list[0]?.length ?? 0)]]} />
      <div className="flex gap-2">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)]">{tr ? "Yeniden üret" : "Regenerate"}</button>
        <CopyButton text={list.join("\n")} />
      </div>
      <ul className="space-y-1.5">
        {list.map((s, i) => <li key={i} className="flex items-center gap-2 rounded-[14px] border border-ink bg-chalk px-3 py-2"><code className="min-w-0 flex-1 font-mono text-sm break-all">{s}</code><CopyButton text={s} compact /></li>)}
      </ul>
      <p className="text-graphite text-sm">{tr ? "Değerler tarayıcının kriptografik rastgele üreteciyle (crypto.getRandomValues) üretilir ve hiçbir yere gönderilmez. API anahtarı ya da oturum sırrı için en az 128 bit önerilir." : "Values come from the browser's cryptographic generator (crypto.getRandomValues) and are never sent anywhere. Use at least 128 bits for API keys or session secrets."}</p>
    </div>
  );
}
