"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { acceptsFile } from "@/core/mime";
import { handOff } from "@/core/handoff";
import { toolPath } from "@/core/routes";
import { Dropzone } from "./Dropzone";
import { CatTile } from "@/components/ui/CatTile";

const copy = {
  tr: {
    ready: (n: number) => (n === 1 ? "1 dosya hazır" : `${n} dosya hazır`),
    pick: "Bu dosyalarla ne yapmak istiyorsun?",
    none: "Bu dosya türü için henüz araç yok.",
    clear: "Dosyaları bırak",
    kinds: "PDF, resim, ses, video, CSV, JSON ve daha fazlası",
    local: "Dosyalar yalnızca bu sekmede açıldı, hiçbir yere gönderilmedi.",
  },
  en: {
    ready: (n: number) => (n === 1 ? "1 file ready" : `${n} files ready`),
    pick: "What do you want to do with them?",
    none: "No tool for this file type yet.",
    clear: "Put the files away",
    kinds: "PDF, images, audio, video, CSV, JSON and more",
    local: "The files were opened in this tab only and sent nowhere.",
  },
};

const SHOWN = 6;

/**
 * Universal drop on the home page. After a drop it stays in place and suggests
 * what to do next, with the most likely tool first, instead of guessing and
 * jumping away. Nothing is uploaded: files are only handed to the chosen tool.
 */
export function HomeDrop() {
  const { locale } = useI18n();
  const c = copy[locale];
  const catalog = useCatalog();
  const [files, setFiles] = useState<File[]>([]);

  if (!files.length)
    return (
      <div className="relative isolate min-h-72 overflow-hidden rounded-[28px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[40%] -z-10 animate-[stayin-spin_18s_linear_infinite] bg-[conic-gradient(from_0deg,var(--blob1),var(--blob2),var(--blob3),var(--blob4),var(--blob1))] opacity-35 blur-[40px]"
        />
        <Dropzone
          accepts={["*/*"]}
          multiple
          onFiles={setFiles}
          fill
          hint={c.kinds}
        />
      </div>
    );

  const matches = catalog.tools.filter(
    (tool) =>
      tool.accepts.length && files.every((f) => acceptsFile(tool.accepts, f)),
  );
  const first =
    matches[0] && catalog.categories.find((x) => x.id === matches[0].category);
  return (
    <div
      className="glass grid min-w-0 gap-3 rounded-[28px] p-5 sm:p-6"
      aria-live="polite"
    >
      <div className="flex min-w-0 items-center gap-3">
        {first && (
          <CatTile
            icon={matches[0].icon}
            color={first.color}
            size={20}
            className="size-[46px] rounded-[16px]"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-bold">
            {c.ready(files.length)}
          </p>
          <p className="text-graphite truncate text-sm">
            {files.map((f) => f.name).join(", ")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFiles([])}
          className="hover:bg-hover grid size-11 shrink-0 place-items-center rounded-full"
          aria-label={c.clear}
        >
          <X size={18} />
        </button>
      </div>
      <p className="font-semibold">{matches.length ? c.pick : c.none}</p>
      <ul className="grid gap-2">
        {matches.slice(0, SHOWN).map((tool, i) => {
          const cat = catalog.categories.find((x) => x.id === tool.category)!;
          return (
            <li key={tool.id}>
              <Link
                href={toolPath(locale, cat, tool)}
                onClick={() => handOff(tool.id, files)}
                className={`flex min-h-12 items-center gap-3 rounded-[16px] border px-3 py-2.5 ${i === 0 ? "bg-ink text-paper border-transparent" : "bg-paper border-ink hover:bg-chalk"}`}
              >
                <CatTile
                  icon={tool.icon}
                  color={cat.color}
                  size={15}
                  className="size-8 rounded-[16px]"
                />
                <span className="min-w-0">
                  <span className="block font-semibold">{tool.name}</span>
                  <span
                    className={`block truncate text-sm ${i === 0 ? "opacity-75" : "text-graphite"}`}
                  >
                    {tool.summary}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="text-graphite flex items-center gap-1.5 text-xs">
        <ShieldCheck
          size={15}
          className="text-ok shrink-0"
          aria-hidden="true"
        />
        {c.local}
      </p>
    </div>
  );
}
