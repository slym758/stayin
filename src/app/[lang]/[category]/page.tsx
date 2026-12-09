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
import { categoryPath, toolPath } from "@/core/routes";
import { Icon } from "@/components/ui/Icon";
import { CatTile, catStyle } from "@/components/ui/CatTile";
import { FlowArt } from "@/components/category/Flow";
import { CategoryTools } from "@/components/category/CategoryTools";
import type { TileData } from "@/components/category/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => categories.map((c) => ({ lang, category: c.slug[lang] })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[category]">): Promise<Metadata> {
  const { lang, category } = await params;
  const cat = isLocale(lang) ? findCategoryBySlug(lang, category) : undefined;
  if (!cat) return {};
  return {
    title: cat.name[lang as Locale],
    description: cat.description[lang as Locale],
    alternates: alternates((l) => categoryPath(l, cat), lang as Locale),
  };
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/[category]">) {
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
  const opens = formatLabels([...new Set(tools.flatMap((x) => x.io.accepts))], kindLabel, 8);
  const index = categories.indexOf(cat) + 1;
  const count = tools.length === 1 ? t.category.countOne : format(t.category.count, { n: tools.length });
  const pill = "inline-flex h-8 items-center gap-2 rounded-full border-[1.5px] border-ink px-3 font-medium";

  return (
    <div className="mx-auto max-w-6xl space-y-10" style={catStyle(cat.color)}>
      <nav aria-label={t.category.categories} className="no-scrollbar -mx-1 overflow-x-auto px-1 py-1">
        <ul className="flex w-max gap-2">
          {categories.map((c) => {
            const n = toolMetas.filter((x) => x.category === c.id).length;
            return (
              <li key={c.id} style={catStyle(c.color)}>
                <Link
                  href={categoryPath(lang, c)}
                  aria-current={c.id === cat.id ? "page" : undefined}
                  className="bg-chalk hover:wash aria-[current=page]:bg-cat flex h-9 items-center gap-2 rounded-full border-[1.5px] border-ink pr-3.5 pl-1.5 text-sm font-semibold whitespace-nowrap aria-[current=page]:text-[#1A1915]"
                >
                  <CatTile icon={c.icon} size={12} className="size-6 rounded-full" />
                  {c.name[lang]}
                  <span className="font-mono text-xs font-normal opacity-60">{n}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <header className="wash relative grid overflow-hidden rounded-[20px] border-[1.5px] border-ink shadow-[5px_5px_0_var(--ink)] md:grid-cols-[minmax(0,1fr)_280px]">
        <div className="relative p-6 sm:p-9">
          <p className="text-graphite flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase">
            <span className="bg-ink text-paper rounded px-1.5 py-0.5 tracking-normal">{String(index).padStart(2, "0")}</span>
            / {String(categories.length).padStart(2, "0")} · {t.category.eyebrow}
          </p>
          <h1 className="mt-4 pr-16 text-[clamp(36px,5.5vw,60px)] leading-[0.98] font-extrabold md:pr-0">{cat.name[lang]}</h1>
          <p className="text-graphite mt-3 max-w-[50ch] text-lg">{cat.description[lang]}</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            <li className={`${pill} bg-cat font-semibold text-[#1A1915]`}>{count}</li>
            {tools.some((x) => x.chainable) && <li className={pill}>{format(t.category.chainable, { n: tools.filter((x) => x.chainable).length })}</li>}
            <li className={pill}>
              <span className="bg-ok size-2 rounded-full" aria-hidden="true" />
              {t.category.local}
            </li>
          </ul>
          {opens.length > 0 && (
            <p className="mt-6 flex flex-wrap items-center gap-1.5 font-mono text-xs">
              <span className="text-graphite mr-1">{t.category.accepts}:</span>
              {opens.map((a) => (
                <span key={a} className="bg-chalk rounded border-[1.5px] border-ink px-1.5 py-0.5">{a}</span>
              ))}
            </p>
          )}
          <span aria-hidden="true" className="bg-cat absolute top-6 right-6 grid size-14 rotate-6 place-items-center rounded-[14px] border-[1.5px] border-ink text-[#1A1915] shadow-[3px_3px_0_var(--ink)] md:hidden">
            <Icon name={cat.icon} size={26} />
          </span>
        </div>
        <div aria-hidden="true" className="mat wash-strong relative hidden border-l-[1.5px] border-ink md:block">
          <span className="text-graphite absolute top-3 left-3 font-mono text-[10px] tracking-widest uppercase">stayin / {cat.slug[lang]}</span>
          <div className="absolute inset-0 grid place-items-center">
            <span className="bg-cat grid size-32 -rotate-6 place-items-center rounded-[26px] border-[1.5px] border-ink text-[#1A1915] shadow-[6px_6px_0_var(--ink)]">
              <Icon name={cat.icon} size={60} />
            </span>
          </div>
          <span className="bg-paper absolute right-5 bottom-5 rotate-3 rounded-md border-[1.5px] border-ink px-2 py-1 font-mono text-xs font-semibold">{count}</span>
        </div>
      </header>

      {tools.length === 0 && <p className="text-graphite text-lg">{t.category.soon}</p>}

      {featured.length > 0 && (
        <section aria-labelledby="featured">
          <h2 id="featured" className="mb-4 text-2xl font-bold">{t.category.featured}</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featured.map((x) => (
              <li key={x.id}>
                <Link href={x.href} className="group bg-chalk flex h-full flex-col overflow-hidden rounded-[16px] border-[1.5px] border-ink lift">
                  <div className="mat wash-strong grid h-40 place-items-center border-b-[1.5px] border-ink px-4">
                    <FlowArt icon={x.icon} from={x.from} to={x.to} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold">{x.name}</h3>
                    <p className="text-graphite mt-1.5 flex-1 text-sm">{x.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                      {t.category.open}
                      <ArrowRight size={15} className="ease-soft transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
