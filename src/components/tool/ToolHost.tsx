"use client";

import { Suspense, useEffect, useSyncExternalStore } from "react";
import { Star } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { toolUis } from "@/tools/ui-loaders.generated";
import { markRecent, toggleFavorite, useStore } from "@/core/storage";
import type { IconName } from "@/core/icons";
import { CatTile } from "@/components/ui/CatTile";

const noSubscribe = () => () => {};

/** Header + lazily loaded tool UI: a tool's code is only downloaded on its own page. */
export function ToolHost({ toolId, icon, name, summary }: { toolId: string; icon: IconName; name: string; summary: string }) {
  const { t } = useI18n();
  const favorites = useStore("favorites");
  const isFav = favorites.includes(toolId);
  const Ui = toolUis[toolId];
  // Tools show clocks, random ids and local settings: render them only in the browser so the
  // prerendered HTML never disagrees with the first client render. Name, summary and help stay static.
  const client = useSyncExternalStore(noSubscribe, () => true, () => false);

  useEffect(() => {
    void markRecent(toolId);
  }, [toolId]);

  return (
    <>
      <header className="mb-6 flex items-start gap-4">
        <CatTile icon={icon} size={26} className="mt-1 hidden size-14 -rotate-3 rounded-[14px] shadow-[3px_3px_0_var(--ink)] sm:grid" />
        <div className="min-w-0 flex-1">
          <h1 className="text-[clamp(30px,4vw,44px)] leading-tight font-extrabold">{name}</h1>
          <p className="text-graphite mt-1 text-lg">{summary}</p>
          <p className="text-ok mt-2 flex items-center gap-2 text-sm font-medium">
            <span className="bg-ok size-2 rounded-full" aria-hidden="true" />
            {t.tool.runsLocally}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void toggleFavorite(toolId)}
          aria-pressed={isFav}
          aria-label={isFav ? t.tool.unfavorite : t.tool.favorite}
          title={isFav ? t.tool.unfavorite : t.tool.favorite}
          className="hover:bg-hover grid size-11 shrink-0 place-items-center rounded-[10px] border-[1.5px] border-ink"
        >
          <Star size={20} className={isFav ? "fill-orange text-orange" : ""} />
        </button>
      </header>
      <Suspense fallback={<p className="text-graphite py-16 text-center">{t.tool.loading}</p>}>
        {client ? <Ui toolId={toolId} /> : <p className="text-graphite py-16 text-center">{t.tool.loading}</p>}
      </Suspense>
    </>
  );
}
