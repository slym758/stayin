import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { format, getDictionary } from "@/i18n";
import { categories, getCategory } from "@/core/categories";
import { toolMetas } from "@/core/catalog";
import { alternates } from "@/core/site";
import { categoryPath, homePath, pagePath, toolPath } from "@/core/routes";
import { ToolCard } from "@/components/tool/ToolCard";
import { HomeDrop } from "@/components/tool/HomeDrop";
import { ContinueStrip } from "@/components/tool/ContinueStrip";
import { CatTile, catStyle } from "@/components/ui/CatTile";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(homePath, lang as Locale) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const t = getDictionary(lang);
  const featured = toolMetas.filter((x) => x.featured).slice(0, 9);

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <section className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="glass rounded-[28px] p-6 sm:p-10">
          <h1 className="text-[clamp(40px,5.6vw,80px)] leading-[0.98] font-extrabold tracking-[-0.045em]">{t.home.title}</h1>
          <p className="text-graphite mt-4 max-w-[46ch] text-lg">{t.home.lead}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {[t.home.noUpload, t.home.onDeviceAi, t.home.offline].map((p) => (
              <li key={p} className="bg-chalk inline-flex items-center gap-2 rounded-full border border-ink px-3 py-1.5 text-sm font-medium">
                <span className="bg-ok size-2 rounded-full" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <HomeDrop />
      </section>

      <ContinueStrip />

      <section aria-labelledby="popular">
        <h2 id="popular" className="mb-4 text-2xl font-bold">{t.home.featured}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool) => (
            <ToolCard key={tool.id} tool={tool} category={getCategory(tool.category)!} locale={lang} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold">{t.home.browse}</h2>
          <p className="text-graphite text-sm">{format(t.home.catSummary, { c: categories.length, n: toolMetas.length })}</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c) => {
            const n = toolMetas.filter((x) => x.category === c.id).length;
            return (
              <li key={c.id}>
                <Link href={categoryPath(lang, c)} style={catStyle(c.color)} className="bg-chalk lift border-ink flex h-full flex-col gap-3 overflow-hidden rounded-[24px] border p-5">
                  <span className="flex items-start justify-between gap-2">
                    <CatTile icon={c.icon} size={20} className="size-11 rounded-[14px]" />
                    <span className="text-2xl font-extrabold tracking-tight" aria-label={n === 1 ? t.category.countOne : format(t.home.toolCount, { n })}>{n}</span>
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{c.name[lang]}</span>
                    <span className="text-graphite hidden text-sm sm:block">{c.description[lang]}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="glass relative grid items-center gap-6 overflow-hidden rounded-[28px] p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="text-[clamp(26px,3vw,36px)] leading-tight font-extrabold">{t.home.chainTitle}</h2>
          <p className="text-graphite mt-2 max-w-[48ch]">{t.home.chainLead}</p>
          <Link href={pagePath(lang, "chains")} className="bg-ink mt-5 inline-flex min-h-11 items-center rounded-full px-5 font-semibold text-[var(--paper-solid)] shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)]">{t.home.chainCta}</Link>
        </div>
        <ol className="flex flex-wrap items-center gap-2">
          {["merge-pdf", "compress-pdf", "page-numbers"].map((id, i) => {
            const tool = toolMetas.find((x) => x.id === id);
            const cat = tool && getCategory(tool.category);
            if (!tool || !cat) return null;
            return (
              <li key={id} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="bg-line h-0.5 w-5 rounded-full" />}
                <Link href={toolPath(lang, cat, tool)} style={catStyle(cat.color)} className="bg-chalk border-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-4 pl-1.5 text-sm font-semibold">
                  <CatTile icon={tool.icon} size={14} className="size-8 rounded-full" />
                  {tool.name[lang]}
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
