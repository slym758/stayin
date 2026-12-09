"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Choice, NumberField, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { uuidV4, uuidV7 } from "./uuid";

const copy = { tr: { version: "Sürüm", count: "Adet", upper: "Büyük harf", hyphens: "Tire ile" }, en: { version: "Version", count: "How many", upper: "Uppercase", hyphens: "With hyphens" } };

type V = "v4" | "v7";
const make = (v: V, n: number) => Array.from({ length: n }, () => (v === "v4" ? uuidV4() : uuidV7()));

export default function UuidGenerator() {
  const { t, locale } = useI18n();
  const c = copy[locale];
  const [version, setVersion] = useState<V>("v4");
  const [count, setCount] = useState(5);
  const [upper, setUpper] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  // Random on every load; the server copy differs, hence suppressHydrationWarning below.
  const [ids, setIds] = useState(() => make("v4", 5));
  const regen = (v = version, n = count) => setIds(make(v, n));
  const shown = ids.map((id) => (hyphens ? id : id.replace(/-/g, ""))).map((id) => (upper ? id.toUpperCase() : id)).join("\n");
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={c.version} value={version} onChange={(v) => { setVersion(v); regen(v); }} options={[{ value: "v4", label: "v4" }, { value: "v7", label: "v7" }]} />
        <NumberField label={c.count} value={count} min={1} max={1000} onChange={(n) => { const v = Math.min(1000, n); setCount(v); regen(version, v); }} />
        <Toggle label={c.upper} checked={upper} onChange={setUpper} />
        <Toggle label={c.hyphens} checked={hyphens} onChange={setHyphens} />
      </div>
      <textarea readOnly suppressHydrationWarning aria-label="UUID" value={shown} className="bg-chalk border-ink h-64 w-full resize-y rounded-[12px] border-[1.5px] p-3 font-mono text-sm" />
      <div className="flex gap-2">
        <Button variant="primary" onClick={() => regen()}><RefreshCw size={16} aria-hidden="true" />{t.common.generate}</Button>
        <CopyButton text={shown} />
      </div>
    </div>
  );
}
