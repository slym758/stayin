import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { CategoryMeta, ToolMeta } from "@/core/types";
import { toolPath } from "@/core/routes";
import { Icon } from "@/components/ui/Icon";

export function ToolCard({ tool, category, locale }: { tool: ToolMeta; category: CategoryMeta; locale: Locale }) {
  return (
    <Link
      href={toolPath(locale, category, tool)}
      className="group bg-chalk flex gap-3 rounded-[12px] border-[1.5px] border-ink p-4 transition-transform hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--ink)]"
    >
      <span className="text-orange mt-0.5"><Icon name={tool.icon} size={20} /></span>
      <span className="min-w-0">
        <span className="block font-semibold">{tool.name[locale]}</span>
        <span className="text-graphite block text-sm">{tool.summary[locale]}</span>
      </span>
    </Link>
  );
}
