"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Output } from "@/components/tool/Panels";
import { Choice } from "@/components/tool/controls";
import { LANGS, toCode, type Lang, type Req } from "./request";

const NAMES: Record<Lang, string> = { curl: "cURL", fetch: "JavaScript fetch", axios: "Axios", node: "Node.js", python: "Python requests", httpie: "HTTPie", go: "Go", php: "PHP cURL", powershell: "PowerShell" };

/** Shows a request as code in the chosen language. */
export function CodeTabs({ req, exclude = [] }: { req: Req; exclude?: Lang[] }) {
  const tr = useI18n().locale === "tr";
  const langs = LANGS.filter((l) => !exclude.includes(l));
  const [lang, setLang] = useState<Lang>(langs[0]);
  return (
    <div className="space-y-3">
      <Choice<Lang> label={tr ? "Dil" : "Language"} value={lang} onChange={setLang} options={langs.map((l) => ({ value: l, label: NAMES[l] }))} />
      <Output label={NAMES[lang]} value={toCode(req, lang)} rows={14} />
    </div>
  );
}
