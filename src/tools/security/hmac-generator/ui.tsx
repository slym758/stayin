"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ResultRows, TextArea, TextInput } from "@/components/tool/Panels";
import { Choice } from "@/components/tool/controls";
import { ALGS, hmac, type Alg } from "./hmac";

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const b64 = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b)));

export default function HmacGenerator() {
  const tr = useI18n().locale === "tr";
  const [key, setKey] = useState("gizli-anahtar");
  const [msg, setMsg] = useState('{"olay":"odeme","tutar":100}');
  const [alg, setAlg] = useState<Alg>("SHA-256");
  const [res, setRes] = useState<{ for: string; sig: ArrayBuffer } | null>(null);
  const id = `${alg}\u0000${key}\u0000${msg}`;
  useEffect(() => {
    let live = true;
    void hmac(key, msg, alg).then((sig) => live && setRes({ for: `${alg}\u0000${key}\u0000${msg}`, sig }));
    return () => { live = false; };
  }, [key, msg, alg]);
  const sig = res?.for === id ? res.sig : null;
  return (
    <div className="space-y-4">
      <TextInput label={tr ? "Gizli anahtar" : "Secret key"} value={key} onChange={setKey} />
      <TextArea label={tr ? "Mesaj" : "Message"} value={msg} onChange={setMsg} rows={5} />
      <Choice label={tr ? "Algoritma" : "Algorithm"} value={alg} onChange={(v) => setAlg(v as Alg)} options={ALGS.map((a) => ({ value: a, label: `HMAC-${a}` }))} />
      {sig && <Box><ResultRows rows={[["Hex", hex(sig)], ["Base64", b64(sig)], ["Base64URL", b64(sig).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")]]} /></Box>}
      <p className="text-graphite text-sm">{tr ? "İmza tarayıcının Web Crypto API'siyle bu sekmede hesaplanır; anahtar ve mesaj hiçbir yere gönderilmez. Webhook imzalarını (Stripe, GitHub, iyzico) doğrulamak için." : "The signature is computed in this tab with the browser's Web Crypto API; key and message are never sent. For checking webhook signatures (Stripe, GitHub and others)."}</p>
    </div>
  );
}
