"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Download, ArrowRight, FileArchive } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { downloadFile, formatBytes } from "@/core/files";
import { canConnect } from "@/core/mime";
import { toolPath } from "@/core/routes";
import { handOff } from "@/core/handoff";
import { useCatalog, useTool } from "@/components/CatalogProvider";
import { Button } from "@/components/ui/Button";
import { BeforeAfter } from "./BeforeAfter";

const NEXT_LIMIT = 6;

interface Props {
  toolId: string;
  inputs: File[];
  outputs: File[];
  /** Show "before → after" sizes; for tools whose job is making files smaller. */
  compareSizes?: boolean;
}

/** Lists produced files with size change, download buttons and "send to" chaining. */
export function ResultFiles({ toolId, inputs, outputs, compareSizes }: Props) {
  const { t, locale } = useI18n();
  const [zipping, setZipping] = useState(false);
  // Browsers block a burst of separate downloads, so several results go out as one ZIP.
  const downloadZip = async () => {
    setZipping(true);
    try {
      const { zipSync } = await import("fflate");
      const used = new Map<string, number>();
      const entries: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
      for (const f of outputs) {
        const n = (used.get(f.name) ?? 0) + 1;
        used.set(f.name, n);
        const name =
          n === 1 ? f.name : f.name.replace(/(\.[^.]+)?$/, ` (${n})$1`);
        const packed = /^(image|video|audio)\/|zip|pdf/.test(f.type);
        entries[name] = [
          new Uint8Array(await f.arrayBuffer()),
          { level: packed ? 0 : 6 },
        ];
      }
      downloadFile(
        new Blob([zipSync(entries) as BlobPart], { type: "application/zip" }),
        `stayin-${toolId}.zip`,
      );
    } finally {
      setZipping(false);
    }
  };
  const single =
    inputs.length === 1 &&
    outputs.length === 1 &&
    inputs[0].type.startsWith("image/") &&
    outputs[0].type.startsWith("image/") &&
    !outputs[0].type.includes("svg");

  return (
    <div className="space-y-4">
      {single && <BeforeAfter before={inputs[0]} after={outputs[0]} />}
      <ul className="divide-line divide-y rounded-[18px] border border-ink bg-chalk">
        {outputs.map((file, i) => {
          const before = compareSizes ? inputs[i]?.size : undefined;
          const smaller = before !== undefined && file.size < before;
          const sizes =
            before === undefined
              ? formatBytes(file.size, locale)
              : format(smaller ? t.result.saved : t.result.larger, {
                  before: formatBytes(before, locale),
                  after: formatBytes(file.size, locale),
                  pct: `%${Math.round((1 - file.size / before) * 100)}`,
                });
          return (
            <li
              key={`${file.name}-${i}`}
              className="flex flex-wrap items-center gap-3 px-4 py-3"
            >
              {file.type.startsWith("image/") && (
                <Thumb file={file} label={t.result.preview} />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-sm">{file.name}</p>
                <p
                  className={`text-sm ${smaller || before === undefined ? "text-graphite" : "text-danger"}`}
                >
                  {sizes}
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() => downloadFile(file, file.name)}
              >
                <Download size={16} aria-hidden="true" /> {t.result.download}
              </Button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        {outputs.length > 1 && (
          <Button
            variant="primary"
            disabled={zipping}
            onClick={() => void downloadZip()}
          >
            <FileArchive size={16} aria-hidden="true" /> {t.result.downloadAll}
          </Button>
        )}
        <NextTools toolId={toolId} outputs={outputs} />
      </div>
    </div>
  );
}

/** "Send to" chips: tools that can take these results next, with the files handed over. */
export function NextTools({
  toolId,
  outputs,
}: {
  toolId: string;
  outputs: File[];
}) {
  const { t, locale } = useI18n();
  const catalog = useCatalog();
  const meta = useTool(toolId);
  // Featured tools and tools from other categories first: those are the likely next steps.
  const next = catalog.tools
    .filter(
      (x) =>
        x.id !== toolId && x.chainable && canConnect(meta.produces, x.accepts),
    )
    .map((x, i) => ({
      x,
      rank: (x.featured ? 0 : 2) + (x.category === meta.category ? 1 : 0),
      i,
    }))
    .sort((a, b) => a.rank - b.rank || a.i - b.i)
    .map(({ x }) => x);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? next : next.slice(0, NEXT_LIMIT);

  if (!next.length) return null;
  return (
    <>
      <span className="text-graphite ml-1 text-sm">{t.result.sendTo}:</span>
      {shown.map((tool) => {
        const cat = catalog.categories.find((c) => c.id === tool.category)!;
        return (
          <Link
            key={tool.id}
            href={toolPath(locale, cat, tool)}
            onClick={() => handOff(tool.id, outputs)}
            className="hover:bg-hover inline-flex min-h-9 items-center gap-1 rounded-full border border-ink px-3 text-sm font-medium"
          >
            {tool.name} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        );
      })}
      {next.length > shown.length && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-graphite hover:text-ink min-h-9 px-2 text-sm font-medium underline underline-offset-4"
        >
          {format(t.result.more, { n: next.length - shown.length })}
        </button>
      )}
    </>
  );
}

/** Small preview of an image result; opens full size in a new tab. */
function Thumb({ file, label }: { file: File; label: string }) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      title={label}
      className="border-line block size-14 shrink-0 overflow-hidden rounded-[10px] border bg-[repeating-conic-gradient(var(--line)_0_25%,transparent_0_50%)] bg-[length:12px_12px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
      <img src={url} alt="" className="size-full object-contain" />
    </a>
  );
}
