"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { ErrorNote, TextArea } from "@/components/tool/Panels";
import { CodeTabs } from "../_lib/CodeTabs";
import { parseCurl } from "../_lib/request";

const SAMPLE = `curl -X POST 'https://api.example.com/v1/orders' \\
  -H 'Content-Type: application/json' \\
  -H 'Authorization: Bearer <token>' \\
  -d '{"product_id": 42, "quantity": 2, "gift": true}'`;

export default function CurlConverter() {
  const tr = useI18n().locale === "tr";
  const [src, setSrc] = useState(SAMPLE);
  const res = useMemo(() => {
    try { return { ok: true as const, req: parseCurl(src) }; } catch { return { ok: false as const }; }
  }, [src]);
  return (
    <div className="space-y-4">
      <TextArea label={tr ? "curl komutu (tarayıcının 'cURL olarak kopyala' çıktısı da olur)" : "curl command (a browser's 'Copy as cURL' works too)"} value={src} onChange={setSrc} rows={7} />
      {res.ok ? <CodeTabs req={res.req} exclude={["curl"]} /> : <ErrorNote>{tr ? "curl ile başlayan ve bir adres içeren bir komut yapıştır." : "Paste a command that starts with curl and contains a URL."}</ErrorNote>}
    </div>
  );
}
