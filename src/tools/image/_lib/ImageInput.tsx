"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { takeHandoff } from "@/core/handoff";
import { toolPath } from "@/core/routes";
import { Dropzone } from "@/components/tool/Dropzone";
import { Button } from "@/components/ui/Button";
import { useCatalog } from "@/components/CatalogProvider";
import type { Img } from "./pixels";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp", "image/avif"];

/** Image viewer/analysis tools: files come from a drop or from the previous tool in a chain. */
export function useImages(toolId: string, multiple = false, accepts = IMAGE_TYPES) {
  const [files, setFiles] = useState<File[]>(() => takeHandoff(toolId) ?? []);
  const picker = <Dropzone accepts={accepts} multiple={multiple} onFiles={(f) => setFiles(multiple ? f : f.slice(0, 1))} />;
  return { files, setFiles, picker };
}

/** Decode on the main thread, scaled so the longest side is at most `max` (0 = full size). */
export async function loadPixels(file: Blob, max = 0): Promise<Img> {
  const bitmap = await createImageBitmap(file);
  try {
    const s = max && Math.max(bitmap.width, bitmap.height) > max ? max / Math.max(bitmap.width, bitmap.height) : 1;
    const w = Math.max(1, Math.round(bitmap.width * s));
    const h = Math.max(1, Math.round(bitmap.height * s));
    const canvas = new OffscreenCanvas(w, h);
    const g = canvas.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(bitmap, 0, 0, w, h);
    return { data: g.getImageData(0, 0, w, h).data, width: w, height: h };
  } finally {
    bitmap.close();
  }
}

/** A blob: URL that lives as long as the component, safe under Strict Mode re-runs. */
export function useBlobUrl(blob: Blob | null | undefined): string | undefined {
  const [url, setUrl] = useState<string>();
  const last = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!blob) return;
    const u = URL.createObjectURL(blob);
    last.current = u;
    // Deferred so the lint rule about synchronous setState in effects holds.
    queueMicrotask(() => last.current === u && setUrl(u));
    return () => {
      last.current = undefined;
      URL.revokeObjectURL(u);
    };
  }, [blob]);
  return blob ? url : undefined;
}

/** Two-column layout with a "start over" button, like FileTool. */
export function ToolLayout({ children, aside, onReset }: { children: ReactNode; aside?: ReactNode; onReset: () => void }) {
  const { t } = useI18n();
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="order-2 min-w-0 space-y-6 lg:order-1">{children}</div>
      <aside className="order-1 space-y-5 self-start rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 lg:order-2">
        {aside}
        <Button className="w-full" onClick={onReset}>
          {t.result.reset}
        </Button>
      </aside>
    </div>
  );
}

/** Link to another tool by id, in the current language. */
export function ToolLink({ id, children }: { id: string; children: ReactNode }) {
  const { locale } = useI18n();
  const catalog = useCatalog();
  const tool = catalog.tools.find((x) => x.id === id);
  const cat = tool && catalog.categories.find((c) => c.id === tool.category);
  if (!tool || !cat) return <>{children}</>;
  return (
    <Link href={toolPath(locale, cat, tool)} className="font-medium underline underline-offset-4">
      {children}
    </Link>
  );
}

export function Panel({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
      {(title || actions) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="font-semibold">{title}</h2>}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
