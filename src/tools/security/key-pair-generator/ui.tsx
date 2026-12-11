"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, TextField } from "@/components/tool/controls";
import { ErrorNote, Output } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { generateKeyPair, type Algo, type KeyPair, type Use } from "../_lib/keys";

export default function KeyPairGenerator() {
  const tr = useI18n().locale === "tr";
  const [algo, setAlgo] = useState<Algo>("ed25519");
  const [use, setUse] = useState<Use>("sign");
  const [comment, setComment] = useState("");
  const [kp, setKp] = useState<KeyPair | null>(null);
  const [fmt, setFmt] = useState<"pem" | "jwk">("pem");
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false);

  const run = async () => {
    setErr(""); setBusy(true); setKp(null);
    try { setKp(await generateKeyPair(algo, algo.startsWith("rsa") ? use : "sign", comment.trim())); }
    catch { setErr(tr ? "Bu tarayıcı seçilen algoritmayı desteklemiyor. Ed25519 için güncel Chrome, Firefox ya da Safari gerekir; RSA ya da ECDSA dene." : "This browser doesn't support that algorithm. Ed25519 needs a current Chrome, Firefox or Safari; try RSA or ECDSA."); }
    finally { setBusy(false); }
  };
  const json = (j: JsonWebKey) => JSON.stringify(j, null, 2);

  return (
    <div className="space-y-4">
      <Choice label={tr ? "Algoritma" : "Algorithm"} value={algo} onChange={(a) => { setAlgo(a); setKp(null); }} options={[
        { value: "ed25519", label: "Ed25519" }, { value: "ecdsa-p256", label: "ECDSA P-256" }, { value: "ecdsa-p384", label: "ECDSA P-384" },
        { value: "rsa-2048", label: "RSA 2048" }, { value: "rsa-3072", label: "RSA 3072" }, { value: "rsa-4096", label: "RSA 4096" },
      ]} />
      {algo.startsWith("rsa") && <Choice label={tr ? "Kullanım" : "Use"} value={use} onChange={setUse} options={[{ value: "sign", label: tr ? "İmza / SSH" : "Signing / SSH" }, { value: "encrypt", label: tr ? "Şifreleme (OAEP)" : "Encryption (OAEP)" }]} />}
      <TextField label={tr ? "SSH yorumu (isteğe bağlı)" : "SSH comment (optional)"} value={comment} onChange={setComment} placeholder="ad@bilgisayar" />
      <button type="button" onClick={() => void run()} disabled={busy} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)] disabled:opacity-40">{busy ? (tr ? "Üretiliyor…" : "Generating…") : (tr ? "Anahtar çifti üret" : "Generate key pair")}</button>
      {err && <ErrorNote>{err}</ErrorNote>}
      {kp && (
        <div className="space-y-4" aria-live="polite">
          {kp.ssh && (
            <div className="space-y-1">
              <Output label={tr ? "OpenSSH açık anahtarı (authorized_keys, GitHub)" : "OpenSSH public key (authorized_keys, GitHub)"} value={kp.ssh} rows={3} />
              <p className="text-graphite font-mono text-xs">{kp.fingerprint}</p>
            </div>
          )}
          <Choice label={tr ? "Biçim" : "Format"} value={fmt} onChange={setFmt} options={[{ value: "pem", label: "PEM" }, { value: "jwk", label: "JWK" }]} />
          <div className="grid gap-4 lg:grid-cols-2">
            <Output label={tr ? "Açık anahtar (paylaşılabilir)" : "Public key (shareable)"} value={fmt === "pem" ? kp.publicPem : json(kp.publicJwk)} rows={8} />
            <Output label={tr ? "Özel anahtar (kimseyle paylaşma)" : "Private key (never share)"} value={fmt === "pem" ? kp.privatePem : json(kp.privateJwk)} rows={8} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => downloadFile(new Blob([kp.publicPem]), "public.pem")}>public.pem</Button>
            <Button onClick={() => downloadFile(new Blob([kp.privatePem]), "private.pem")}>private.pem</Button>
            {kp.ssh && <Button onClick={() => downloadFile(new Blob([kp.ssh + "\n"]), `id_${algo.startsWith("rsa") ? "rsa" : algo === "ed25519" ? "ed25519" : "ecdsa"}.pub`)}>.pub</Button>}
          </div>
        </div>
      )}
      <p className="text-graphite text-sm">{tr ? "Anahtarlar tarayıcının Web Crypto motoruyla bu cihazda üretilir, hiçbir yere gönderilmez. Özel anahtar PKCS#8 PEM biçimindedir; OpenSSH ile kullanmak için ssh-keygen -p -f private.pem komutuyla dönüştürebilir ya da doğrudan JWT imzalama, TLS ve uygulama içi şifreleme için kullanabilirsin." : "Keys are generated on this device by the browser's Web Crypto engine and never sent anywhere. The private key is PKCS#8 PEM; use it for JWT signing, TLS or app-level crypto, or convert it for OpenSSH."}</p>
    </div>
  );
}
