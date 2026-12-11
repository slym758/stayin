import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { format, getDictionary } from "@/i18n";
import { categories, getCategory } from "@/core/categories";
import { toolMetas } from "@/core/catalog";
import { alternates } from "@/core/site";
import { categoryPath, homePath, pagePath, toolPath } from "@/core/routes";
import { HomeDrop } from "@/components/tool/HomeDrop";
import { HomePersonal } from "@/components/tool/HomePersonal";
import { ToolPreview } from "@/components/home/ToolPreview";
import {
  CategoryExplorer,
  type ExplorerCategory,
} from "@/components/home/CategoryExplorer";
import { Icon } from "@/components/ui/Icon";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ChevronDown,
  CloudOff,
  Gift,
  ServerOff,
  UserX,
} from "lucide-react";
import type { ToolMeta } from "@/core/types";
import { CatTile, catStyle } from "@/components/ui/CatTile";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(homePath, lang as Locale) };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const t = getDictionary(lang);
  const byId = (ids: string[]) =>
    ids
      .map((id) => toolMetas.find((x) => x.id === id))
      .filter((x): x is ToolMeta => x !== undefined);
  const toolLink = (tool: ToolMeta) =>
    toolPath(lang, getCategory(tool.category)!, tool);
  const quick = byId(QUICK);
  const bento = byId(BENTO);
  const tasks = byId(TASKS);
  const showcase = (id: string, n: number) => {
    const list = toolMetas.filter((x) => x.category === id);
    return [
      ...list.filter((x) => x.featured),
      ...list.filter((x) => !x.featured),
    ].slice(0, n);
  };
  const security = byId(PRIVACY);
  const explorer: ExplorerCategory[] = categories.flatMap((c) => {
    const lead = toolMetas.find((x) => x.id === LEAD[c.id]);
    const tools = lead
      ? [lead, ...showcase(c.id, 8).filter((x) => x.id !== lead.id)].slice(0, 8)
      : showcase(c.id, 8);
    if (!tools.length) return [];
    const n = toolMetas.filter((x) => x.category === c.id).length;
    return [
      {
        id: c.id,
        name: c.name[lang],
        description: c.description[lang],
        color: c.color,
        icon: c.icon,
        count: n,
        countLabel: t.home.statTools,
        href: categoryPath(lang, c),
        allLabel: format(t.home.allIn, { c: c.name[lang], n }),
        tools: tools.map((x) => ({
          id: x.id,
          name: x.name[lang],
          summary: x.summary[lang],
          icon: x.icon,
          href: toolLink(x),
        })),
        preview: (
          <ToolPreview
            copy={t.preview}
            id={tools[0].id}
            locale={lang}
            count={toolMetas.length}
          />
        ),
      },
    ];
  });
  const faq = t.home.faq.map(
    ([q, a]) => [q, format(a, { n: toolMetas.length })] as const,
  );
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const pill =
    "bg-chalk border-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-4 pl-1.5 text-sm font-semibold";

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <section className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="glass rounded-[28px] p-6 sm:p-10">
          <h1 className="text-[clamp(40px,5.6vw,80px)] leading-[0.98] font-extrabold tracking-[-0.045em]">
            {t.home.title}
          </h1>
          <p className="text-graphite mt-4 max-w-[46ch] text-lg">
            {t.home.lead}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {[t.home.noUpload, t.home.onDeviceAi, t.home.offline].map((p) => (
              <li
                key={p}
                className="bg-chalk inline-flex items-center gap-2 rounded-full border border-ink px-3 py-1.5 text-sm font-medium"
              >
                <span
                  className="bg-ok size-2 rounded-full"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>
          <dl className="border-line mt-8 grid grid-cols-3 gap-4 border-t pt-6">
            {(
              [
                [toolMetas.length, t.home.statTools],
                [categories.length, t.home.statCats],
                [0, t.home.statUploads],
              ] as const
            ).map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-[clamp(30px,3.6vw,48px)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
                  {n}
                </dd>
                <dd className="text-graphite mt-1 text-sm">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HomeDrop />
      </section>

      <section aria-labelledby="quick">
        <SectionHead id="quick" title={t.home.quick} lead={t.home.quickLead} />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quick.map((tool) => {
            const cat = getCategory(tool.category)!;
            return (
              <li key={tool.id}>
                <Link
                  href={toolLink(tool)}
                  style={catStyle(cat.color)}
                  className="wash lift border-ink relative flex h-full min-h-32 flex-col justify-between gap-4 overflow-hidden rounded-[22px] border p-4"
                >
                  <Icon
                    name={tool.icon}
                    size={88}
                    className="pointer-events-none absolute -right-4 -bottom-5 text-[var(--cat-v)] opacity-[0.14]"
                  />
                  <CatTile
                    icon={tool.icon}
                    color={cat.color}
                    size={20}
                    className="size-11 rounded-[16px]"
                  />
                  <span className="relative leading-snug font-bold">
                    {tool.name[lang]}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <HomePersonal />

      <section aria-labelledby="popular">
        <SectionHead
          id="popular"
          title={t.home.featured}
          lead={t.home.featuredLead}
        />
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {bento.map((tool, i) => {
            const cat = getCategory(tool.category)!;
            const size =
              i === 0
                ? "sm:col-span-2 lg:row-span-2"
                : i < 3
                  ? "sm:col-span-2"
                  : "";
            return (
              <li key={tool.id} className={size}>
                <Link
                  href={toolLink(tool)}
                  style={catStyle(cat.color)}
                  className="group bg-chalk lift border-ink flex h-full flex-col overflow-hidden rounded-[28px] border"
                >
                  <div
                    className={`wash relative grid flex-1 place-items-center overflow-hidden p-6 ${i === 0 ? "min-h-64" : "min-h-36"}`}
                  >
                    <ToolPreview
                      copy={t.preview}
                      id={tool.id}
                      locale={lang}
                      count={toolMetas.length}
                    />
                  </div>
                  {i < 3 ? (
                    <div className="flex items-start gap-3 p-5">
                      <CatTile icon={tool.icon} color={cat.color} />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block font-bold ${i === 0 ? "text-2xl tracking-tight" : "text-base"}`}
                        >
                          {tool.name[lang]}
                        </span>
                        <span className="text-graphite mt-0.5 block text-sm">
                          {tool.summary[lang]}
                        </span>
                      </span>
                      <ArrowRight
                        size={18}
                        className="text-graphite ease-soft mt-1 shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <div className="p-4">
                      <span className="block font-bold">{tool.name[lang]}</span>
                      <span className="text-graphite mt-0.5 line-clamp-2 text-sm">
                        {tool.summary[lang]}
                      </span>
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="tasks">
        <SectionHead id="tasks" title={t.home.tasks} lead={t.home.tasksLead} />
        <ul className="flex flex-wrap gap-2">
          {tasks.map((tool) => {
            const cat = getCategory(tool.category)!;
            return (
              <li key={tool.id}>
                <Link
                  href={toolLink(tool)}
                  style={catStyle(cat.color)}
                  className={`${pill} hover:bg-hover`}
                >
                  <CatTile
                    icon={tool.icon}
                    color={cat.color}
                    size={14}
                    className="size-8 rounded-full"
                  />
                  {tool.name[lang]}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="browse">
        <SectionHead
          id="browse"
          title={t.home.browse}
          lead={t.home.browseLead}
          aside={format(t.home.catSummary, {
            c: categories.length,
            n: toolMetas.length,
          })}
        />
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c) => {
            const n = toolMetas.filter((x) => x.category === c.id).length;
            return (
              <li key={c.id}>
                <Link
                  href={categoryPath(lang, c)}
                  style={catStyle(c.color)}
                  className="bg-chalk lift border-ink flex h-full flex-col gap-3 overflow-hidden rounded-[24px] border p-5"
                >
                  <span className="flex items-start justify-between gap-2">
                    <CatTile
                      icon={c.icon}
                      size={20}
                      className="size-9 rounded-[16px]"
                    />
                    <span
                      className="text-2xl font-extrabold tracking-tight"
                      aria-label={
                        n === 1
                          ? t.category.countOne
                          : format(t.home.toolCount, { n })
                      }
                    >
                      {n}
                    </span>
                  </span>
                  <span>
                    <span className="block text-lg font-bold">
                      {c.name[lang]}
                    </span>
                    <span className="text-graphite hidden text-sm sm:block">
                      {c.description[lang]}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="glass relative grid items-center gap-6 overflow-hidden rounded-[28px] p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="text-[clamp(26px,3vw,36px)] leading-tight font-extrabold">
            {t.home.chainTitle}
          </h2>
          <p className="text-graphite mt-2 max-w-[48ch]">{t.home.chainLead}</p>
          <Link
            href={pagePath(lang, "chains")}
            className="bg-ink mt-5 inline-flex min-h-11 items-center rounded-full px-5 font-semibold text-[var(--paper-solid)] shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)]"
          >
            {t.home.chainCta}
          </Link>
        </div>
        <ol className="flex flex-wrap items-center gap-2">
          {["merge-pdf", "compress-pdf", "page-numbers"].map((id, i) => {
            const tool = toolMetas.find((x) => x.id === id);
            const cat = tool && getCategory(tool.category);
            if (!tool || !cat) return null;
            return (
              <li key={id} className="flex items-center gap-2">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="bg-line h-0.5 w-5 rounded-full"
                  />
                )}
                <Link
                  href={toolPath(lang, cat, tool)}
                  style={catStyle(cat.color)}
                  className="bg-chalk border-ink flex min-h-11 items-center gap-2 rounded-full border py-1 pr-4 pl-1.5 text-sm font-semibold"
                >
                  <CatTile
                    icon={tool.icon}
                    size={14}
                    className="size-8 rounded-full"
                  />
                  {tool.name[lang]}
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="by-category">
        <SectionHead
          id="by-category"
          title={t.home.byCategory}
          lead={t.home.byCategoryLead}
        />
        <CategoryExplorer
          items={explorer}
          label={t.home.byCategory}
          openLabel={t.home.open}
        />
      </section>

      <section
        aria-labelledby="privacy"
        className="glass grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[28px] p-6 sm:p-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
      >
        <div>
          <h2
            id="privacy"
            className="text-[clamp(28px,3.4vw,44px)] leading-[1.02] font-extrabold tracking-[-0.04em]"
          >
            {t.home.privacyTitle}
          </h2>
          <p className="text-graphite mt-3 max-w-[52ch]">
            {t.home.privacyLead}
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {(
              [
                [ServerOff, t.home.pNoUpload, t.home.pNoUploadText],
                [UserX, t.home.pNoAccount, t.home.pNoAccountText],
                [CloudOff, t.home.pNoCloud, t.home.pNoCloudText],
                [Gift, t.home.pFree, t.home.pFreeText],
              ] as const
            ).map(([I, h, p]) => (
              <li key={h} className="flex gap-3">
                <span className="bg-ink grid size-10 shrink-0 place-items-center rounded-full text-[var(--paper-solid)]">
                  <I size={18} aria-hidden="true" />
                </span>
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
                  <Link
                    href={toolLink(tool)}
                    className="bg-chalk hover:bg-hover border-ink flex items-center gap-3 rounded-[16px] border p-2.5"
                  >
                    <CatTile
                      icon={tool.icon}
                      color={cat.color}
                      size={15}
                      className="size-9 rounded-[14px]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">
                        {tool.name[lang]}
                      </span>
                      <span className="text-graphite block truncate text-xs">
                        {tool.summary[lang]}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-graphite shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq">
        <SectionHead id="faq" title={t.home.faqTitle} />
        <div className="glass divide-line divide-y rounded-[24px] px-5 sm:px-7">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown
                  size={18}
                  className="text-graphite ease-soft shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-graphite max-w-[70ch] pb-4">{a}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
          }}
        />
      </section>
    </div>
  );
}

/** Tools behind the "Quick actions" tiles: the jobs people come for most. */
const QUICK = [
  "compress-image",
  "convert-image",
  "resize-image",
  "merge-pdf",
  "split-pdf",
  "compress-pdf",
  "csv-json",
  "json-formatter",
  "password-generator",
  "unit-converter",
  "zip-create",
  "word-counter",
];

/** One-step conversions shown as "Common tasks" chips. */
const TASKS = [
  "jpg-to-png",
  "png-to-jpg",
  "webp-to-jpg",
  "webp-to-png",
  "svg-to-png",
  "remove-background-color",
  "pdf-to-images",
  "images-to-pdf",
  "pdf-to-text",
  "watermark-pdf",
  "image-watermark",
  "qr-generator",
];

/** Tools listed beside the privacy promise: the ones that remove or lock away personal data. */
const PRIVACY = [
  "remove-image-metadata",
  "pdf-remove-metadata",
  "redact-image",
  "text-redactor",
  "file-encrypt",
  "password-generator",
];

/** Tools in the featured bento, biggest first. Each has a drawing in ToolPreview. */
const BENTO = [
  "compress-image",
  "merge-pdf",
  "json-formatter",
  "password-generator",
  "qr-generator",
  "color-palette",
  "remove-background-color",
];

function SectionHead({
  id,
  title,
  lead,
  aside,
}: {
  id: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2
          id={id}
          className="text-[clamp(28px,3.2vw,40px)] leading-[1.05] font-extrabold tracking-[-0.04em]"
        >
          {title}
        </h2>
        {lead && <p className="text-graphite mt-1.5 max-w-[60ch]">{lead}</p>}
      </div>
      {aside && <p className="text-graphite text-sm">{aside}</p>}
    </div>
  );
}

/** The tool each category leads with in the explorer; each has a drawing in ToolPreview. */
const LEAD: Record<string, string> = {
  image: "add-text-to-image",
  pdf: "merge-pdf",
  data: "csv-json",
  developer: "json-formatter",
  text: "word-counter",
  design: "box-shadow-generator",
  media: "audio-trimmer",
  files: "zip-create",
  utilities: "qr-generator",
  business: "invoice-generator",
  social: "social-image",
  security: "file-encrypt",
};
