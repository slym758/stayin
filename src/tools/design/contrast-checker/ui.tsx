"use client";

import { useI18n } from "@/i18n/client";
import { ColorField } from "@/components/tool/controls";
import { Box, SplitLayout } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { contrast, fixContrast, parseColor, wcag } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { fg: "Yazı rengi", bg: "Arka plan", swap: "Yer değiştir", ratio: "Kontrast oranı", normal: "Normal metin", large: "Büyük metin (24px / 19px kalın)", ui: "Simge ve arayüz öğeleri", pass: "Geçer", fail: "Kalır", fix: "Öneri", fixAA: "AA için yazı rengi", fixAAA: "AAA için yazı rengi", use: "Kullan", none: "Bu arka planla ulaşılamıyor", sampleH: "Okunabilir mi?", sampleP: "Bu paragraf seçtiğin renklerle yazıldı. Küçük metinlerde en az 4.5:1 oran gerekir; başlıklar 3:1 ile yetinebilir." },
  en: { fg: "Text colour", bg: "Background", swap: "Swap", ratio: "Contrast ratio", normal: "Normal text", large: "Large text (24px / 19px bold)", ui: "Icons and UI parts", pass: "Pass", fail: "Fail", fix: "Suggestion", fixAA: "Text colour for AA", fixAAA: "Text colour for AAA", use: "Use", none: "Not reachable on this background", sampleH: "Is this readable?", sampleP: "This paragraph uses your colours. Small text needs at least 4.5:1; headings can manage with 3:1." },
};

export default function ContrastChecker() {
  const c = copy[useI18n().locale];
  const { o, setO, set } = useOpts({ fg: "#6b6458", bg: "#f3eee4" });
  const ratio = contrast(parseColor(o.fg)!, parseColor(o.bg)!);
  const w = wcag(ratio);
  const badge = (ok: boolean, label: string) => (
    <span className={`rounded-full border-[1.5px] border-ink px-2.5 py-0.5 text-xs font-bold text-[#1a1915] ${ok ? "bg-[#aee0c8]" : "bg-[#f3b3c5]"}`}>{label} {ok ? c.pass : c.fail}</span>
  );
  const aa = fixContrast(o.fg, o.bg, 4.5), aaa = fixContrast(o.fg, o.bg, 7);
  return (
    <SplitLayout
      aside={
        <>
          <ColorField label={c.fg} value={o.fg} onChange={set("fg")} />
          <ColorField label={c.bg} value={o.bg} onChange={set("bg")} />
          <Button className="w-full" onClick={() => setO({ fg: o.bg, bg: o.fg })}>{c.swap}</Button>
        </>
      }
    >
      <div className="rounded-[12px] border-[1.5px] border-ink p-6" style={{ background: o.bg, color: o.fg }}>
        <p className="font-display text-3xl font-black">{c.sampleH}</p>
        <p className="mt-2 max-w-prose">{c.sampleP}</p>
      </div>
      <Box title={c.ratio}>
        <p className="font-display text-5xl font-black">{ratio.toFixed(2)}:1</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex flex-wrap items-center gap-2"><dt className="w-56 font-medium">{c.normal}</dt><dd className="flex gap-2">{badge(w.aaNormal, "AA")}{badge(w.aaaNormal, "AAA")}</dd></div>
          <div className="flex flex-wrap items-center gap-2"><dt className="w-56 font-medium">{c.large}</dt><dd className="flex gap-2">{badge(w.aaLarge, "AA")}{badge(w.aaaLarge, "AAA")}</dd></div>
          <div className="flex flex-wrap items-center gap-2"><dt className="w-56 font-medium">{c.ui}</dt><dd>{badge(w.ui, "AA")}</dd></div>
        </dl>
      </Box>
      {!w.aaaNormal && (
        <Box title={c.fix}>
          {([[c.fixAA, w.aaNormal ? null : aa, !w.aaNormal], [c.fixAAA, aaa, true]] as const).filter((r) => r[2]).map(([label, col]) => (
            <div key={label} className="flex flex-wrap items-center gap-3 py-1.5 text-sm">
              <span className="w-44 font-medium">{label}</span>
              {col ? (
                <>
                  <span className="size-7 rounded-[6px] border-[1.5px] border-ink" style={{ background: col }} />
                  <code className="font-mono">{col}</code>
                  <Button onClick={() => set("fg")(col.toLowerCase())}>{c.use}</Button>
                </>
              ) : <span className="text-graphite">{c.none}</span>}
            </div>
          ))}
        </Box>
      )}
    </SplitLayout>
  );
}
