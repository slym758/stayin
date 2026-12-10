"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, ResultRows, TextInput } from "@/components/tool/Panels";
import { Choice } from "@/components/tool/controls";
import { CopyButton } from "@/components/ui/CopyButton";
import { base32Decode, base32Encode } from "@/ops/dev";
import { otpauthUri, totp, type Algo } from "../_lib/otp";

const randomSecret = () => base32Encode(crypto.getRandomValues(new Uint8Array(20)), false);

export default function TotpGenerator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [secret, setSecret] = useState(randomSecret);
  const [label, setLabel] = useState("ayse@ornek.com");
  const [issuer, setIssuer] = useState("Stayin");
  const [digits, setDigits] = useState(6);
  const [period, setPeriod] = useState(30);
  const [algo, setAlgo] = useState<Algo>("SHA-1");
  const [now, setNow] = useState(() => Date.now());
  const [codes, setCodes] = useState<{ prev: string; cur: string; next: string } | null>(null);
  const [qr, setQr] = useState("");

  let key: Uint8Array | null = null;
  try { key = base32Decode(secret); if (!key.length) key = null; } catch { key = null; }
  const step = Math.floor(now / 1000 / period);
  const left = period - (Math.floor(now / 1000) % period);
  const uri = otpauthUri({ secret: secret.replace(/[\s=-]/g, "").toUpperCase(), label, issuer, digits, period, algo });

  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(id); }, []);
  useEffect(() => {
    if (!key) return;
    let alive = true;
    const t = step * period * 1000;
    Promise.all([totp(key, t - period * 1000, period, digits, algo), totp(key, t, period, digits, algo), totp(key, t + period * 1000, period, digits, algo)]).then(([prev, cur, next]) => { if (alive) setCodes({ prev, cur, next }); });
    return () => { alive = false; };
    // key is derived from secret
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secret, step, period, digits, algo]);
  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(uri, { margin: 1, width: 220 }).then((u) => { if (alive) setQr(u); });
    return () => { alive = false; };
  }, [uri]);

  const fmt = (c: string) => (c.length === 6 ? `${c.slice(0, 3)} ${c.slice(3)}` : c.length === 8 ? `${c.slice(0, 4)} ${c.slice(4)}` : c);
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex items-end gap-2">
          <div className="flex-1"><TextInput label={tr ? "Gizli anahtar (Base32)" : "Secret key (Base32)"} value={secret} onChange={setSecret} invalid={!key} /></div>
          <button type="button" onClick={() => setSecret(randomSecret())} className="rounded-full border-[1.5px] border-ink px-3 py-2 text-sm">{tr ? "Yeni anahtar" : "New secret"}</button>
        </div>
        {!key && <ErrorNote>{tr ? "Anahtar yalnızca A–Z ve 2–7 karakterlerinden oluşmalı." : "The secret may only contain A–Z and 2–7."}</ErrorNote>}
        <div className="grid grid-cols-2 gap-3">
          <TextInput label={tr ? "Hesap adı" : "Account name"} value={label} onChange={setLabel} mono={false} />
          <TextInput label={tr ? "Hizmet adı (issuer)" : "Issuer"} value={issuer} onChange={setIssuer} mono={false} />
        </div>
        <Choice label={tr ? "Hane" : "Digits"} value={digits} onChange={setDigits} options={[{ value: 6, label: "6" }, { value: 8, label: "8" }]} />
        <Choice label={tr ? "Süre (sn)" : "Period (s)"} value={period} onChange={setPeriod} options={[{ value: 30, label: "30" }, { value: 60, label: "60" }]} />
        <Choice<Algo> label={tr ? "Algoritma" : "Algorithm"} value={algo} onChange={setAlgo} options={[{ value: "SHA-1", label: "SHA-1" }, { value: "SHA-256", label: "SHA-256" }, { value: "SHA-512", label: "SHA-512" }]} />
        <p className="text-graphite text-sm">{tr ? "Çoğu uygulama (Google Authenticator dahil) yalnızca SHA-1, 6 hane ve 30 saniyeyi tam destekler." : "Most apps (including Google Authenticator) only fully support SHA-1, 6 digits and 30 seconds."}</p>
      </div>
      <div className="space-y-4">
        <Box>
          <div className="flex items-center gap-4">
            <span className="font-display text-5xl font-bold tabular-nums" aria-live="polite">{key && codes ? fmt(codes.cur) : "— — —"}</span>
            {codes && <CopyButton compact text={codes.cur} />}
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full border border-ink"><div className="h-full bg-[#FF5B1F] transition-[width] duration-200" style={{ width: `${(left / period) * 100}%` }} /></div>
          <p className="text-graphite mt-1 text-sm">{tr ? `${left} saniye kaldı` : `${left} s left`}{codes && ` · ${tr ? "önceki" : "previous"} ${fmt(codes.prev)} · ${tr ? "sonraki" : "next"} ${fmt(codes.next)}`}</p>
        </Box>
        <Box title={tr ? "Doğrulama uygulamasına ekle" : "Add to an authenticator app"}>
          {/* eslint-disable-next-line @next/next/no-img-element -- local data URL */}
          {qr && <img src={qr} alt={tr ? "otpauth QR kodu" : "otpauth QR code"} width={220} height={220} className="rounded-[8px] border-[1.5px] border-ink bg-white" />}
          <ResultRows rows={[["otpauth URI", uri]]} />
        </Box>
        <p className="text-graphite text-sm">{tr ? "Kodlar cihazında hesaplanır; anahtar hiçbir yere gönderilmez. Yine de gerçek hesaplarının anahtarlarını paylaşılan bilgisayarlarda kullanma." : "Codes are computed on your device and the secret is never sent anywhere. Still, avoid entering real account secrets on shared computers."}</p>
      </div>
    </div>
  );
}
