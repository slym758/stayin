"use client";

import type { CSSProperties, ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { SplitLayout } from "@/components/tool/Panels";
import { CopyButton } from "@/components/ui/CopyButton";

const copy = { tr: { preview: "Önizleme", code: "CSS kodu" }, en: { preview: "Preview", code: "CSS code" } };

/**
 * Shared layout for CSS generators: controls on the side, a live preview and
 * copyable code. `stage` is the preview background; `children` the previewed element.
 */
export function CssStudio({ controls, code, children, stage, stageClass = "" }: { controls: ReactNode; code: string; children: ReactNode; stage?: CSSProperties; stageClass?: string }) {
  const c = copy[useI18n().locale];
  return (
    <SplitLayout aside={controls}>
      <section aria-label={c.preview} className={`grid min-h-[340px] place-items-center overflow-hidden rounded-[12px] border-[1.5px] border-ink p-8 ${stageClass}`} style={{ color: "#1a1915", background: "#f3eee4", ...stage }}>
        {children}
      </section>
      <section className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold">{c.code}</h2>
          <CopyButton text={code} />
        </div>
        <pre className="overflow-x-auto font-mono text-sm leading-6 whitespace-pre-wrap">{code}</pre>
      </section>
    </SplitLayout>
  );
}
