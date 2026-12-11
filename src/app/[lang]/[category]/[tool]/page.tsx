import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { allToolParams, findToolBySlug, toolMetas } from "@/core/catalog";
import { getCategory } from "@/core/categories";
import { nextToolsFor } from "@/core/chain";
import { alternates } from "@/core/site";
import { categoryPath, homePath, toolPath } from "@/core/routes";
import { ToolHost } from "@/components/tool/ToolHost";
import { catStyle } from "@/components/ui/CatTile";
import { ToolCard } from "@/components/tool/ToolCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return allToolParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[category]/[tool]">): Promise<Metadata> {
  const { lang, category, tool } = await params;
  const meta = isLocale(lang)
    ? findToolBySlug(lang, category, tool)
    : undefined;
  if (!meta) return {};
  const cat = getCategory(meta.category)!;
  const l = lang as Locale;
  return {
    title: meta.name[l],
    description: meta.summary[l],
    keywords: meta.keywords[l],
    alternates: alternates((x) => toolPath(x, cat, meta), l),
  };
}

export default async function ToolPage({
  params,
}: PageProps<"/[lang]/[category]/[tool]">) {
  const { lang, category, tool } = await params;
  if (!isLocale(lang)) notFound();
  const meta = findToolBySlug(lang, category, tool);
  if (!meta) notFound();
  const t = getDictionary(lang);
  // Image-in, image-out tools open a large editor, so their page gets more width.
  const editor =
    meta.io.accepts.some((a: string) => a.startsWith("image/")) &&
    meta.io.produces.every((p: string) => p.startsWith("image/"));
  const cat = getCategory(meta.category)!;
  const related = [
    ...nextToolsFor(meta, toolMetas),
    ...toolMetas.filter(
      (x) => x.category === meta.category && x.id !== meta.id,
    ),
  ]
    .filter((x, i, all) => all.findIndex((y) => y.id === x.id) === i)
    .slice(0, 3);

  return (
    <div
      className={`mx-auto ${editor ? "max-w-[1440px]" : "max-w-6xl"}`}
      style={catStyle(cat.color)}
    >
      <nav
        aria-label={t.tool.breadcrumb}
        className="text-graphite mb-4 flex flex-wrap items-center gap-2 text-sm"
      >
        <Link
          href={homePath(lang)}
          className="hover:text-ink underline-offset-4 hover:underline"
        >
          {t.nav.home}
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={categoryPath(lang, cat)}
          className="hover:text-ink underline-offset-4 hover:underline"
        >
          {cat.name[lang]}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium" aria-current="page">
          {meta.name[lang]}
        </span>
      </nav>
      <ToolHost
        toolId={meta.id}
        icon={meta.icon}
        name={meta.name[lang]}
        summary={meta.summary[lang]}
      />

      <section className="glass mt-12 grid gap-8 rounded-[28px] p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="mb-2 text-xl font-bold">{t.tool.howItWorks}</h2>
          <p className="text-graphite max-w-[65ch] leading-relaxed">
            {meta.howItWorks[lang]}
          </p>
        </div>
        {related.length > 0 && (
          <div>
            <h2 className="mb-3 text-xl font-bold">{t.tool.related}</h2>
            <div className="grid gap-3">
              {related.map((r) => (
                <ToolCard
                  key={r.id}
                  tool={r}
                  category={getCategory(r.category)!}
                  locale={lang}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
