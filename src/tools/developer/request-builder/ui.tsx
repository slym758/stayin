"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, TextArea, TextInput } from "@/components/tool/Panels";
import { Choice, Toggle } from "@/components/tool/controls";
import { CodeTabs } from "../_lib/CodeTabs";
import type { Req } from "../_lib/request";

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"] as const;
type Auth = "none" | "bearer" | "basic" | "apikey";

export default function RequestBuilder() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [method, setMethod] = useState<(typeof METHODS)[number]>("POST");
  const [url, setUrl] = useState("https://api.example.com/v1/items");
  const [params, setParams] = useState("page=1\nlimit=20");
  const [headers, setHeaders] = useState("Accept: application/json");
  const [bodyType, setBodyType] = useState<"json" | "form" | "text" | "none">("json");
  const [body, setBody] = useState('{\n  "name": "Kalem",\n  "price": 12.5\n}');
  const [auth, setAuth] = useState<Auth>("bearer");
  const [token, setToken] = useState("<token>");
  const [user, setUser] = useState("user:password");
  const [keyName, setKeyName] = useState("X-API-Key");
  const [follow, setFollow] = useState(false);

  const u = (() => {
    const qs = params.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const k = l.indexOf("="); return k < 0 ? encodeURIComponent(l) : `${encodeURIComponent(l.slice(0, k))}=${encodeURIComponent(l.slice(k + 1))}`; }).join("&");
    return qs ? url + (url.includes("?") ? "&" : "?") + qs : url;
  })();
  const hs: [string, string][] = headers.split("\n").map((l) => l.trim()).filter((l) => l.includes(":")).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]);
  const hasBody = bodyType !== "none" && !["GET", "HEAD"].includes(method);
  if (hasBody) hs.push(["Content-Type", bodyType === "json" ? "application/json" : bodyType === "form" ? "application/x-www-form-urlencoded" : "text/plain"]);
  if (auth === "bearer") hs.push(["Authorization", `Bearer ${token}`]);
  if (auth === "apikey") hs.push([keyName, token]);
  const formBody = body.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const k = l.indexOf("="); return k < 0 ? encodeURIComponent(l) : `${encodeURIComponent(l.slice(0, k))}=${encodeURIComponent(l.slice(k + 1))}`; }).join("&");
  const req: Req = { method, url: u, headers: hs, body: hasBody ? (bodyType === "form" ? formBody : body) : undefined, user: auth === "basic" ? user : undefined, followRedirects: follow };
  let jsonError = "";
  if (hasBody && bodyType === "json") try { JSON.parse(body); } catch (e) { jsonError = e instanceof Error ? e.message : String(e); }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="space-y-4">
        <Choice label={tr ? "Yöntem" : "Method"} value={method} onChange={setMethod} options={METHODS.map((m) => ({ value: m, label: m }))} />
        <TextInput label="URL" value={url} onChange={setUrl} />
        <TextArea label={tr ? "Sorgu parametreleri (her satıra anahtar=değer)" : "Query parameters (key=value per line)"} value={params} onChange={setParams} rows={3} />
        <TextArea label={tr ? "Başlıklar (her satıra Ad: değer)" : "Headers (Name: value per line)"} value={headers} onChange={setHeaders} rows={3} />
        <Box title={tr ? "Kimlik doğrulama" : "Authentication"}>
          <div className="space-y-3">
            <Choice<Auth> label="" value={auth} onChange={setAuth} options={[{ value: "none", label: tr ? "Yok" : "None" }, { value: "bearer", label: "Bearer" }, { value: "basic", label: "Basic" }, { value: "apikey", label: "API key" }]} />
            {auth === "basic" && <TextInput label={tr ? "kullanıcı:parola" : "user:password"} value={user} onChange={setUser} />}
            {auth === "apikey" && <TextInput label={tr ? "Başlık adı" : "Header name"} value={keyName} onChange={setKeyName} />}
            {(auth === "bearer" || auth === "apikey") && <TextInput label={tr ? "Anahtar / token" : "Key / token"} value={token} onChange={setToken} />}
          </div>
        </Box>
        {!["GET", "HEAD"].includes(method) && (
          <Box title={tr ? "Gövde" : "Body"}>
            <div className="space-y-3">
              <Choice label="" value={bodyType} onChange={setBodyType} options={[{ value: "json", label: "JSON" }, { value: "form", label: tr ? "Form (anahtar=değer)" : "Form (key=value)" }, { value: "text", label: tr ? "Metin" : "Text" }, { value: "none", label: tr ? "Yok" : "None" }]} />
              {bodyType !== "none" && <TextArea label="" value={body} onChange={setBody} rows={6} />}
              {jsonError && <p className="text-danger text-sm">{jsonError}</p>}
            </div>
          </Box>
        )}
        <Toggle label={tr ? "Yönlendirmeleri izle" : "Follow redirects"} checked={follow} onChange={setFollow} />
      </div>
      <div><CodeTabs req={req} /></div>
    </div>
  );
}
