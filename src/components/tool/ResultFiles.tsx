"use client";

import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { downloadFile, formatBytes } from "@/core/files";
import { canConnect } from "@/core/mime";
import { toolPath } from "@/core/routes";
import { handOff } from "@/core/handoff";
import { useCatalog, useTool } from "@/components/CatalogProvider";
import { Button } from "@/components/ui/Button";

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
  const catalog = useCatalog();
  const meta = useTool(toolId);
  const next = catalog.tools.filter((x) => x.id !== toolId && x.chainable && canConnect(meta.produces, x.accepts));

  return (
    <div className="space-y-4">
      <ul className="divide-line divide-y rounded-[12px] border-[1.5px] border-ink bg-chalk">
        {outputs.map((file, i) => {
          const before = compareSizes ? inputs[i]?.size : undefined;
          const smaller = before !== undefined && file.size < before;
          const sizes = before === undefined
            ? formatBytes(file.size, locale)
            : format(smaller ? t.result.saved : t.result.larger, {
                before: formatBytes(before, locale),
                after: formatBytes(file.size, locale),
                pct: `%${Math.round((1 - file.size / before) * 100)}`,
              });
          return (
            <li key={`${file.name}-${i}`} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-sm">{file.name}</p>
                <p className={`text-sm ${smaller || before === undefined ? "text-graphite" : "text-danger"}`}>{sizes}</p>
              </div>
              <Button variant="ghost" onClick={() => downloadFile(file, file.name)}>
                <Download size={16} aria-hidden="true" /> {t.result.download}
              </Button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        {outputs.length > 1 && (
          <Button variant="primary" onClick={() => outputs.forEach((f) => downloadFile(f, f.name))}>
            <Download size={16} aria-hidden="true" /> {t.result.downloadAll}
          </Button>
        )}
        {next.length > 0 && <span className="text-graphite ml-1 text-sm">{t.result.sendTo}:</span>}
        {next.map((tool) => {
          const cat = catalog.categories.find((c) => c.id === tool.category)!;
          return (
            <Link
              key={tool.id}
              href={toolPath(locale, cat, tool)}
              onClick={() => handOff(tool.id, outputs)}
              className="hover:bg-hover inline-flex min-h-9 items-center gap-1 rounded-full border-[1.5px] border-ink px-3 text-sm font-medium"
            >
              {tool.name} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
