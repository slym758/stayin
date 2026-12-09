"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { useCatalog } from "@/components/CatalogProvider";
import { acceptsFile } from "@/core/mime";
import { handOff } from "@/core/handoff";
import { toolPath } from "@/core/routes";
import { Dropzone } from "./Dropzone";
import { CatTile } from "@/components/ui/CatTile";

const copy = {
  tr: { pick: "Bu dosyayla ne yapalım?", none: "Bu dosya türü için henüz araç yok.", other: "Başka dosya" },
  en: { pick: "What should we do with it?", none: "No tool for this file type yet.", other: "Another file" },
};

/** Universal drop on the home page: works out the file type and lays out matching tools. */
export function HomeDrop() {
  const { locale } = useI18n();
  const c = copy[locale];
  const catalog = useCatalog();
  const [files, setFiles] = useState<File[]>([]);

  if (!files.length) return <Dropzone accepts={["*/*"]} multiple onFiles={setFiles} />;

  const matches = catalog.tools.filter((tool) => tool.accepts.length && files.every((f) => acceptsFile(tool.accepts, f)));
  return (
    <div className="bg-paper min-h-56 rounded-[14px] border-2 border-ink p-5">
      <p className="truncate font-mono text-sm">{files.map((f) => f.name).join(", ")}</p>
      <p className="font-display mt-2 mb-3 text-xl font-bold">{matches.length ? c.pick : c.none}</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {matches.map((tool) => {
          const cat = catalog.categories.find((x) => x.id === tool.category)!;
          return (
            <li key={tool.id}>
              <Link href={toolPath(locale, cat, tool)} onClick={() => handOff(tool.id, files)} className="bg-chalk hover:bg-hover flex items-center gap-2 rounded-[10px] border-[1.5px] border-ink px-3 py-2.5 font-medium">
                <CatTile icon={tool.icon} color={cat.color} size={15} className="size-7 rounded-[8px]" />
                {tool.name}
              </Link>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setFiles([])} className="text-graphite mt-4 text-sm underline underline-offset-4">{c.other}</button>
    </div>
  );
}
