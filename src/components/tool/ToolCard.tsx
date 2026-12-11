import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { CategoryMeta, ToolMeta } from "@/core/types";
import { toolPath } from "@/core/routes";
import { CatTile, catStyle } from "@/components/ui/CatTile";

export function ToolCard({
  tool,
  category,
  locale,
}: {
  tool: ToolMeta;
  category: CategoryMeta;
  locale: Locale;
}) {
  return (
    <Link
      href={toolPath(locale, category, tool)}
      style={catStyle(category.color)}
      className="group bg-chalk lift flex gap-3 rounded-[20px] border border-ink p-4"
    >
      <CatTile icon={tool.icon} color={category.color} />
      <span className="min-w-0">
        <span className="block font-semibold">{tool.name[locale]}</span>
        <span className="text-graphite block text-sm">
          {tool.summary[locale]}
        </span>
      </span>
    </Link>
  );
}
