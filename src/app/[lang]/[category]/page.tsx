import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { format, getDictionary } from "@/i18n";
import { categories } from "@/core/categories";
import { findCategoryBySlug, toolMetas, toolsInCategory } from "@/core/catalog";
import { formatLabels, primaryKind, type FormatKind } from "@/core/formats";
import { alternates } from "@/core/site";
import { categoryPath, homePath, toolPath } from "@/core/routes";
import { CatTile, catStyle } from "@/components/ui/CatTile";
import { FlowArt } from "@/components/category/Flow";
import { ScrollRow } from "@/components/ui/ScrollRow";
import { CategoryTools } from "@/components/category/CategoryTools";
import type { TileData } from "@/components/category/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    categories.map((c) => ({ lang, category: c.slug[lang] })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[category]">): Promise<Metadata> {
  const { lang, category } = await params;
  const cat = isLocale(lang) ? findCategoryBySlug(lang, category) : undefined;
  if (!cat) return {};
  return {
    title: cat.name[lang as Locale],
    description: cat.description[lang as Locale],
    alternates: alternates((l) => categoryPath(l, cat), lang as Locale),
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/[lang]/[category]">) {
  const { lang, category } = await params;
  if (!isLocale(lang)) notFound();
  const cat = findCategoryBySlug(lang, category);
  if (!cat) notFound();
  const t = getDictionary(lang);
  const kindLabel = (k: FormatKind) => t.formats[k];
  const tools = toolsInCategory(cat.id);
  const tiles: TileData[] = tools.map((x) => ({
    id: x.id,
    name: x.name[lang],
    summary: x.summary[lang],
    icon: x.icon,
    href: toolPath(lang, cat, x),
    featured: !!x.featured,
    chainable: x.chainable,
    kind: primaryKind(x.io.accepts),
    from: formatLabels(x.io.accepts, kindLabel),
    to: formatLabels(x.io.produces, kindLabel),
  }));
  const featured = tiles.filter((x) => x.featured).slice(0, 3);
  const opens = formatLabels(
    [...new Set(tools.flatMap((x) => x.io.accepts))],
    kindLabel,
    8,
  );
  const count =
    tools.length === 1
      ? t.category.countOne
      : format(t.category.count, { n: tools.length });
  const pill =
    "bg-chalk inline-flex h-9 items-center gap-2 rounded-full border border-ink px-3.5 font-medium";

  return (
    <div className="mx-auto max-w-6xl space-y-8" style={catStyle(cat.color)}>
      <nav
        aria-label={t.category.categories}
        className="text-graphite flex flex-wrap items-center gap-2 text-sm"
      >
        <Link
          href={homePath(lang)}
          className="hover:text-ink underline-offset-4 hover:underline"
        >
          {t.nav.home}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium" aria-current="page">
          {cat.name[lang]}
        </span>
      </nav>

      <header className="wash border-ink relative overflow-hidden rounded-[28px] border p-6 shadow-[inset_0_1px_0_var(--glass-hi),var(--glass-shadow)] sm:p-9">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 size-56 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--cat)_70%,transparent),transparent_70%)] blur-2xl"
        />
        <div className="relative flex items-start gap-5">
          <CatTile
            icon={cat.icon}
            size={28}
            className="size-16 rounded-[20px]"
          />
          <div className="min-w-0 flex-1">
            <h1 className="text-[clamp(34px,5vw,56px)] leading-[0.98] font-extrabold tracking-[-0.045em]">
              {cat.name[lang]}
            </h1>
            <p className="text-graphite mt-2 max-w-[56ch] text-lg">
              {cat.description[lang]}
            </p>
          </div>
        </div>
        <ul className="relative mt-6 flex flex-wrap gap-2 text-sm">
          <li className={`${pill} font-semibold`}>{count}</li>
          {tools.some((x) => x.chainable) && (
            <li className={pill}>
              {format(t.category.chainable, {
                n: tools.filter((x) => x.chainable).length,
              })}
            </li>
          )}
          <li className={pill}>
            <span
              className="bg-ok size-2 rounded-full shadow-[0_0_0_3px_color-mix(in_oklab,var(--ok)_25%,transparent)]"
              aria-hidden="true"
            />
            {t.category.local}
          </li>
        </ul>
        {opens.length > 0 && (
          <p className="relative mt-4 flex flex-wrap items-center gap-1.5 text-sm">
            <span className="text-graphite mr-1">{t.category.accepts}:</span>
            {opens.map((a) => (
              <span
                key={a}
                className="bg-paper border-ink rounded-full border px-2.5 py-0.5 text-xs font-semibold"
              >
                {a}
              </span>
            ))}
          </p>
        )}
      </header>

      <nav aria-label={t.category.categories}>
        <ScrollRow className="py-1">
          <ul className="flex w-max gap-2">
            {categories.map((c) => {
              const n = toolMetas.filter((x) => x.category === c.id).length;
              return (
                <li key={c.id} style={catStyle(c.color)}>
                  <Link
                    href={categoryPath(lang, c)}
                    aria-current={c.id === cat.id ? "page" : undefined}
                    className="bg-chalk border-ink aria-[current=page]:bg-ink aria-[current=page]:text-[var(--paper-solid)] flex min-h-10 items-center gap-2 rounded-full border pr-3.5 pl-1.5 text-sm font-semibold whitespace-nowrap"
                  >
                    <CatTile
                      icon={c.icon}
                      size={12}
                      className="size-7 rounded-full"
                    />
                    {c.name[lang]}
                    <span className="text-xs font-normal opacity-60">{n}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </ScrollRow>
      </nav>

      {tools.length === 0 && (
        <p className="text-graphite text-lg">{t.category.soon}</p>
      )}

      {featured.length > 0 && (
        <section aria-labelledby="featured">
          <h2 id="featured" className="mb-4 text-2xl font-bold">
            {t.category.featured}
          </h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featured.map((x) => (
              <li key={x.id}>
                <Link
                  href={x.href}
                  className="group bg-chalk lift border-ink flex h-full flex-col overflow-hidden rounded-[24px] border"
                >
                  <div className="wash grid h-40 place-items-center px-4">
                    <FlowArt icon={x.icon} from={x.from} to={x.to} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold">{x.name}</h3>
                    <p className="text-graphite mt-1.5 flex-1 text-sm">
                      {x.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                      {t.category.open}
                      <ArrowRight
                        size={15}
                        className="ease-soft transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tools.length > 0 && <CategoryTools tools={tiles} />}
    </div>
  );
}
