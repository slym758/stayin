"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { useTool } from "@/components/CatalogProvider";
import { takeHandoff } from "@/core/handoff";
import { downloadFile } from "@/core/files";
import type { ToolUiProps } from "@/components/tool/types";
import { Dropzone } from "@/components/tool/Dropzone";
import { FullPage } from "@/components/tool/FullPage";
import { Button } from "@/components/ui/Button";
import { CatTile } from "@/components/ui/CatTile";
import { createDoc } from "@/canvas/scene";
import { exportName, type ExportType } from "@/canvas/export";
import { CanvasWorkspace } from "@/canvas/react/CanvasWorkspace";
import { useCanvasEditor } from "@/canvas/react/hooks";

const copy = {
  tr: {
    blank: "Boş tuvalle başla",
    or: "ya da",
    close: "Tuvali kapat",
    format: "Biçim",
    scale: "Ölçek",
    exporting: "Hazırlanıyor…",
  },
  en: {
    blank: "Start with a blank canvas",
    or: "or",
    close: "Close the canvas",
    format: "Format",
    scale: "Scale",
    exporting: "Preparing…",
  },
};

const SIZES: [string, number, number][] = [
  ["1:1", 1080, 1080],
  ["4:5", 1080, 1350],
  ["9:16", 1080, 1920],
  ["16:9", 1920, 1080],
];

export default function DesignCanvas({ toolId }: ToolUiProps) {
  const { t, locale } = useI18n();
  const c = copy[locale];
  const meta = useTool(toolId);
  const editor = useCanvasEditor(() => createDoc(1080, 1080));
  // Files sent from another tool open straight away.
  const [handed] = useState(() => takeHandoff(toolId));
  const [open, setOpen] = useState(!!handed?.length);
  const [type, setType] = useState<ExportType>("image/png");
  const [scale, setScale] = useState(1);
  const [busy, setBusy] = useState(false);

  const loadFiles = async (files: File[]) => {
    const [first, ...rest] = files;
    if (!first) return;
    await editor.addImage(first, { asDocument: true });
    for (const f of rest) await editor.addImage(f);
  };

  useEffect(() => {
    if (handed?.length) void loadFiles(handed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!open) {
    return (
      <div className="space-y-4">
        <Dropzone
          accepts={meta.accepts}
          multiple
          onFiles={(f) => {
            setOpen(true);
            void loadFiles(f);
          }}
        />
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-graphite text-sm">{c.or}</span>
          {SIZES.map(([label, w, h]) => (
            <Button
              key={label}
              onClick={() => {
                editor.load(createDoc(w, h));
                setOpen(true);
              }}
              className="min-h-10 text-sm"
            >
              {c.blank} · {label}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  const download = async () => {
    setBusy(true);
    try {
      const blob = await editor.exportImage({ type, scale, quality: 0.92 });
      downloadFile(blob, exportName(`stayin-${toolId}`, type));
    } finally {
      setBusy(false);
    }
  };

  return (
    <FullPage label={meta.name}>
      <CanvasWorkspace
        editor={editor}
        className="relative flex-1"
        title={
          <>
            <button
              type="button"
              onClick={() => {
                editor.load(createDoc(1080, 1080));
                setOpen(false);
              }}
              aria-label={c.close}
              title={c.close}
              className="hover:bg-hover grid size-9 shrink-0 place-items-center rounded-full"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <CatTile
              icon={meta.icon}
              size={16}
              className="size-9 rounded-[12px]"
            />
            <h1 className="hidden truncate text-[15px] font-extrabold tracking-tight sm:block">
              {meta.name}
            </h1>
          </>
        }
        actions={
          <>
            <label className="bg-paper border-line hidden min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm sm:flex">
              <span className="text-graphite text-xs font-semibold">
                {c.format}
              </span>
              <select
                value={type}
                onChange={(e) => setType(e.currentTarget.value as ExportType)}
                className="bg-transparent font-semibold outline-none"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/webp">WebP</option>
              </select>
            </label>
            <label className="bg-paper border-line hidden min-h-9 items-center gap-1.5 rounded-full border px-3 text-sm md:flex">
              <span className="text-graphite text-xs font-semibold">
                {c.scale}
              </span>
              <select
                value={scale}
                onChange={(e) => setScale(Number(e.currentTarget.value))}
                className="bg-transparent font-semibold outline-none"
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={2}>2×</option>
                <option value={3}>3×</option>
              </select>
            </label>
            <Button
              variant="primary"
              className="min-h-9 px-4 text-sm"
              disabled={busy}
              onClick={() => void download()}
            >
              <Download size={15} aria-hidden="true" />{" "}
              {busy ? c.exporting : t.result.download}
            </Button>
          </>
        }
      />
    </FullPage>
  );
}
