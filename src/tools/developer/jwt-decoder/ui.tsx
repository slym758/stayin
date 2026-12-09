"use client";

import { useId, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import { claimDate, decodeJwt } from "./decode";

const SAMPLE = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlN0YXlpbiIsImlhdCI6MTc2NTAwMDAwMCwiZXhwIjoxOTAwMDAwMDAwfQ.c2lnbmF0dXJl";

const copy = {
  tr: { token: "JWT", header: "Başlık", payload: "İçerik", invalid: "Bu bir JWT değil gibi görünüyor.", expires: "Bitiş", issued: "Oluşturulma", notBefore: "Geçerlilik başlangıcı", expired: "süresi dolmuş", valid: "geçerli", unsigned: "İmza doğrulanmadı" },
  en: { token: "JWT", header: "Header", payload: "Payload", invalid: "This does not look like a JWT.", expires: "Expires", issued: "Issued", notBefore: "Not before", expired: "expired", valid: "valid", unsigned: "Signature not verified" },
};

export default function JwtDecoder() {
  const { locale } = useI18n();
  const c = copy[locale];
  const id = useId();
  const [token, setToken] = useState(SAMPLE);
  const [now] = useState(() => Date.now());
  const decoded = useMemo(() => {
    try {
      return decodeJwt(token);
    } catch {
      return null;
    }
  }, [token]);
  const fmt = (d: Date) => d.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
  const claims = decoded
    ? ([["exp", c.expires], ["iat", c.issued], ["nbf", c.notBefore]] as const).flatMap(([k, label]) => {
        const d = claimDate(decoded.payload[k]);
        return d ? [{ k, label, d }] : [];
      })
    : [];
  const block = (title: string, value: unknown) => {
    const json = JSON.stringify(value, null, 2);
    return (
      <div>
        <div className="mb-1 flex items-center justify-between"><p className="text-sm font-medium">{title}</p><CopyButton text={json} /></div>
        <pre className="bg-chalk border-ink overflow-auto rounded-[12px] border-[1.5px] p-3 font-mono text-sm">{json}</pre>
      </div>
    );
  };
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={id} className="mb-1 block text-sm font-medium">{c.token}</label>
        <textarea id={id} spellCheck={false} value={token} onChange={(e) => setToken(e.currentTarget.value)} className="bg-paper border-ink h-28 w-full resize-y rounded-[12px] border-[1.5px] p-3 font-mono text-sm break-all" />
      </div>
      {!decoded ? (
        <p role="alert" className="text-danger">{c.invalid}</p>
      ) : (
        <>
          {claims.length > 0 && (
            <ul className="flex flex-wrap gap-2 text-sm">
              {claims.map(({ k, label, d }) => (
                <li key={k} className="border-ink rounded-full border-[1.5px] px-3 py-1">
                  <span className="font-medium">{label}:</span> {fmt(d)}
                  {k === "exp" && <span className={d.getTime() < now ? "text-danger" : "text-graphite"}> · {d.getTime() < now ? c.expired : c.valid}</span>}
                </li>
              ))}
              <li className="text-graphite px-1 py-1">{c.unsigned}</li>
            </ul>
          )}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {block(c.header, decoded.header)}
            {block(c.payload, decoded.payload)}
          </div>
        </>
      )}
    </div>
  );
}
