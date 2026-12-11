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
import { HomePersonal } from "@/components/tool/HomePersonal";
import { ArrowRight, ChevronDown, CloudOff, Gift, ServerOff, UserX } from "lucide-react";
import type { ToolMeta } from "@/core/types";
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
  const byId = (ids: string[]) => ids.map((id) => toolMetas.find((x) => x.id === id)).filter((x): x is ToolMeta => x !== undefined);
  const quick = byId(QUICK);
  const tasks = byId(TASKS);
  const showcase = (id: string, n: number) => {
    const list = toolMetas.filter((x) => x.category === id);
    return [...list.filter((x) => x.featured), ...list.filter((x) => !x.featured)].slice(0, n);
  };
  const security = byId(PRIVACY);
  const faq = t.home.faq.map(([q, a]) => [q, format(a, { n: toolMetas.length })] as const);
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const toolLink = (tool: ToolMeta) => toolPath(lang, getCategory(tool.category)!, tool);
  const pill = "bg-chalk border-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-4 pl-1.5 text-sm font-semibold";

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

      <section aria-labelledby="quick">
        <h2 id="quick" className="mb-4 text-2xl font-bold">{t.home.quick}</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quick.map((tool) => {
            const cat = getCategory(tool.category)!;
            return (
              <li key={tool.id}>
                <Link href={toolLink(tool)} style={catStyle(cat.color)} className="bg-chalk lift border-ink flex h-full flex-col gap-3 rounded-[20px] border p-4">
                  <CatTile icon={tool.icon} color={cat.color} />
                  <span className="text-sm leading-snug font-semibold">{tool.name[lang]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <HomePersonal />

      <section aria-labelledby="popular">
        <h2 id="popular" className="mb-4 text-2xl font-bold">{t.home.featured}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tool) => (
            <ToolCard key={tool.id} tool={tool} category={getCategory(tool.category)!} locale={lang} />
          ))}
        </div>
      </section>

      <section aria-labelledby="tasks">
        <h2 id="tasks" className="mb-4 text-2xl font-bold">{t.home.tasks}</h2>
        <ul className="flex flex-wrap gap-2">
          {tasks.map((tool) => {
            const cat = getCategory(tool.category)!;
            return (
              <li key={tool.id}>
                <Link href={toolLink(tool)} style={catStyle(cat.color)} className={`${pill} hover:bg-hover`}>
                  <CatTile icon={tool.icon} color={cat.color} size={14} className="size-8 rounded-full" />
                  {tool.name[lang]}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="browse">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 id="browse" className="text-2xl font-bold">{t.home.browse}</h2>
          <p className="text-graphite text-sm">{format(t.home.catSummary, { c: categories.length, n: toolMetas.length })}</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c) => {
            const n = toolMetas.filter((x) => x.category === c.id).length;
            return (
              <li key={c.id}>
                <Link href={categoryPath(lang, c)} style={catStyle(c.color)} className="bg-chalk lift border-ink flex h-full flex-col gap-3 overflow-hidden rounded-[24px] border p-5">
                  <span className="flex items-start justify-between gap-2">
                    <CatTile icon={c.icon} size={20} className="size-9 rounded-[16px]" />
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

      <section aria-labelledby="by-category" className="space-y-4">
        <h2 id="by-category" className="text-2xl font-bold">{t.home.byCategory}</h2>
        {categories.map((c) => {
          const list = showcase(c.id, 6);
          if (!list.length) return null;
          const n = toolMetas.filter((x) => x.category === c.id).length;
          return (
            <article key={c.id} style={catStyle(c.color)} aria-labelledby={`cat-${c.id}`} className="bg-chalk border-ink relative grid grid-cols-[minmax(0,1fr)] gap-5 overflow-hidden rounded-[28px] border p-5 sm:p-7 lg:grid-cols-[260px_minmax(0,1fr)]">
              <span aria-hidden="true" className="pointer-events-none absolute -top-16 -left-16 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--cat)_55%,transparent),transparent_70%)] blur-2xl" />
              <header className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <CatTile icon={c.icon} size={22} className="size-12 rounded-[18px]" />
                  <div>
                    <h3 id={`cat-${c.id}`} className="text-2xl font-extrabold tracking-tight">{c.name[lang]}</h3>
                    <p className="text-graphite text-sm">{n === 1 ? t.category.countOne : format(t.home.toolCount, { n })}</p>
                  </div>
                </div>
                <p className="text-graphite">{c.description[lang]}</p>
                <Link href={categoryPath(lang, c)} className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold">
                  {format(t.home.allIn, { c: c.name[lang], n })}
                  <ArrowRight size={15} className="ease-soft transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </header>
              <ul className="relative grid gap-2 sm:grid-cols-2 2xl:grid-cols-3">
                {list.map((tool, i) => (
                  <li key={tool.id} className={i >= 4 ? "hidden sm:block" : undefined}>
                    <Link href={toolLink(tool)} className="bg-paper hover:bg-hover border-ink flex h-full gap-3 rounded-[18px] border p-3">
                      <CatTile icon={tool.icon} color={c.color} size={15} className="size-9 rounded-[14px]" />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{tool.name[lang]}</span>
                        <span className="text-graphite line-clamp-2 text-xs">{tool.summary[lang]}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>

      <section aria-labelledby="privacy" className="glass grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[28px] p-6 sm:p-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <h2 id="privacy" className="text-[clamp(28px,3.4vw,44px)] leading-[1.02] font-extrabold tracking-[-0.04em]">{t.home.privacyTitle}</h2>
          <p className="text-graphite mt-3 max-w-[52ch]">{t.home.privacyLead}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {([[ServerOff, t.home.pNoUpload, t.home.pNoUploadText], [UserX, t.home.pNoAccount, t.home.pNoAccountText], [CloudOff, t.home.pNoCloud, t.home.pNoCloudText], [Gift, t.home.pFree, t.home.pFreeText]] as const).map(([I, h, p]) => (
              <li key={h} className="flex gap-3">
                <span className="bg-ink grid size-10 shrink-0 place-items-center rounded-full text-[var(--paper-solid)]"><I size={18} aria-hidden="true" /></span>
                <span>
                  <span className="block font-semibold">{h}</span>
                  <span className="text-graphite block text-sm">{p}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-bold">{t.home.privacyTools}</h3>
          <ul className="space-y-2">
            {security.map((tool) => {
              const cat = getCategory(tool.category)!;
              return (
                <li key={tool.id}>
                  <Link href={toolLink(tool)} className="bg-chalk hover:bg-hover border-ink flex items-center gap-3 rounded-[16px] border p-2.5">
                    <CatTile icon={tool.icon} color={cat.color} size={15} className="size-9 rounded-[14px]" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{tool.name[lang]}</span>
                      <span className="text-graphite block truncate text-xs">{tool.summary[lang]}</span>
                    </span>
                    <ArrowRight size={16} className="text-graphite shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-2xl font-bold">{t.home.faqTitle}</h2>
        <div className="glass divide-line divide-y rounded-[24px] px-5 sm:px-7">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown size={18} className="text-graphite ease-soft shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="text-graphite max-w-[70ch] pb-4">{a}</p>
            </details>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      </section>
    </div>
  );
}

/** Tools behind the "Quick actions" tiles: the jobs people come for most. */
const QUICK = ["compress-image", "convert-image", "resize-image", "merge-pdf", "split-pdf", "compress-pdf", "csv-json", "json-formatter", "password-generator", "unit-converter", "zip-create", "word-counter"];

/** One-step conversions shown as "Common tasks" chips. */
const TASKS = ["jpg-to-png", "png-to-jpg", "webp-to-jpg", "webp-to-png", "svg-to-png", "remove-background-color", "pdf-to-images", "images-to-pdf", "pdf-to-text", "watermark-pdf", "image-watermark", "qr-generator"];

/** Tools listed beside the privacy promise: the ones that remove or lock away personal data. */
const PRIVACY = ["remove-image-metadata", "pdf-remove-metadata", "redact-image", "text-redactor", "file-encrypt", "password-generator"];
