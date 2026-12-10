"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { ErrorNote, Output, TextArea, TextInput } from "@/components/tool/Panels";
import { Choice } from "@/components/tool/controls";
import { signJwt } from "../_lib/otp";

type Alg = "HS256" | "HS384" | "HS512";

export default function JwtGenerator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [alg, setAlg] = useState<Alg>("HS256");
  const [payload, setPayload] = useState(() => {
    const now = Math.floor(Date.now() / 1000);
    return JSON.stringify({ sub: "1234", name: tr ? "Ayşe Yılmaz" : "Ada Lovelace", role: "admin", iat: now, exp: now + 3600 }, null, 2);
  });
  const [secret, setSecret] = useState("degistir-beni-en-az-32-karakter-olsun");
  const [token, setToken] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    let p: object;
    try { p = JSON.parse(payload); } catch (e) { queueMicrotask(() => { if (alive) { setErr(e instanceof Error ? e.message : String(e)); setToken(""); } }); return () => { alive = false; }; }
    signJwt({}, p, secret, alg).then((t) => { if (alive) { setToken(t); setErr(""); } });
    return () => { alive = false; };
  }, [payload, secret, alg]);

  const addClaim = (k: string, v: number) => { try { const p = JSON.parse(payload); p[k] = v; setPayload(JSON.stringify(p, null, 2)); } catch { /* invalid JSON: leave as is */ } };
  const now = () => Math.floor(Date.now() / 1000);
  const weak = new TextEncoder().encode(secret).length < { HS256: 32, HS384: 48, HS512: 64 }[alg];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Choice<Alg> label={tr ? "Algoritma" : "Algorithm"} value={alg} onChange={setAlg} options={[{ value: "HS256", label: "HS256" }, { value: "HS384", label: "HS384" }, { value: "HS512", label: "HS512" }]} />
        <TextArea label={tr ? "Yük (payload, JSON)" : "Payload (JSON)"} value={payload} onChange={setPayload} rows={10} />
        <div className="flex flex-wrap gap-2 text-sm">
          <button type="button" className="rounded-full border-[1.5px] border-ink px-3 py-1" onClick={() => addClaim("iat", now())}>iat = {tr ? "şimdi" : "now"}</button>
          <button type="button" className="rounded-full border-[1.5px] border-ink px-3 py-1" onClick={() => addClaim("exp", now() + 3600)}>exp = +1 {tr ? "saat" : "hour"}</button>
          <button type="button" className="rounded-full border-[1.5px] border-ink px-3 py-1" onClick={() => addClaim("exp", now() + 86400)}>exp = +1 {tr ? "gün" : "day"}</button>
          <button type="button" className="rounded-full border-[1.5px] border-ink px-3 py-1" onClick={() => addClaim("nbf", now())}>nbf = {tr ? "şimdi" : "now"}</button>
        </div>
        <TextInput label={tr ? "Gizli anahtar" : "Secret"} value={secret} onChange={setSecret} />
        {weak && <p className="text-graphite text-sm">{tr ? `Uyarı: ${alg} için anahtar en az ${{ HS256: 32, HS384: 48, HS512: 64 }[alg]} bayt olmalı; kısa anahtarlar kaba kuvvetle kırılabilir.` : `Warning: ${alg} needs a secret of at least ${{ HS256: 32, HS384: 48, HS512: 64 }[alg]} bytes; short secrets can be brute-forced.`}</p>}
      </div>
      <div className="space-y-4">
        {err ? <ErrorNote>{tr ? "Yük geçerli JSON değil: " : "Payload is not valid JSON: "}{err}</ErrorNote> : <Output label="JWT" value={token} rows={8} />}
        {token && (
          <p className="font-mono text-sm break-all">
            {token.split(".").map((p, i) => <span key={i} className={["text-[#d4483b]", "text-[#7b4fd6]", "text-[#1e8fb5]"][i]}>{i ? "." : ""}{p}</span>)}
          </p>
        )}
        <p className="text-graphite text-sm">{tr ? "İmza tarayıcının WebCrypto HMAC'i ile cihazında atılır. Üretilen jetonu çözmek için 'JWT çözücü' aracını kullanabilirsin." : "The signature is made on your device with WebCrypto HMAC. Use the JWT decoder tool to inspect the token."}</p>
      </div>
    </div>
  );
}
