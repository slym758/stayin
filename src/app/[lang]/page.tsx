import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { format, getDictionary } from "@/i18n";
import { categories, getCategory } from "@/core/categories";
import { toolMetas } from "@/core/catalog";
import { alternates } from "@/core/site";
import { categoryPath, homePath } from "@/core/routes";
import { ToolCard } from "@/components/tool/ToolCard";
import { HomeDrop } from "@/components/tool/HomeDrop";
import { CatTile, catStyle } from "@/components/ui/CatTile";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(homePath, lang as Locale) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const t = getDictionary(lang);
  const featured = toolMetas.filter((x) => x.featured);

  return (
    <div className="mx-auto max-w-6xl space-y-12">
      <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div>
          <h1 className="text-[clamp(36px,5vw,58px)] leading-[1.02] font-extrabold">{t.home.title}</h1>
          <p className="text-graphite mt-4 max-w-[46ch] text-lg">{t.home.lead}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {[t.home.noUpload, t.home.onDeviceAi, t.home.offline].map((p) => (
              <li key={p} className="bg-paper inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink px-3 py-1 text-sm font-medium">
                <span className="bg-ok size-2 rounded-full" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <HomeDrop />
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((tool) => (
          <ToolCard key={tool.id} tool={tool} category={getCategory(tool.category)!} locale={lang} />
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">{t.home.browse}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c) => {
            const n = toolMetas.filter((x) => x.category === c.id).length;
            return (
              <li key={c.id}>
                <Link href={categoryPath(lang, c)} style={catStyle(c.color)} className="wash lift flex h-full gap-3 rounded-[12px] border-[1.5px] border-ink p-4">
                  <CatTile icon={c.icon} />
                  <span>
                    <span className="block font-semibold">{c.name[lang]}</span>
                    <span className="text-graphite block text-sm">{c.description[lang]}</span>
                    <span className="text-graphite mt-1 block font-mono text-xs">{n === 1 ? t.category.countOne : format(t.home.toolCount, { n })}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
