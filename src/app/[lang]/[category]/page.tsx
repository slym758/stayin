import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { categories } from "@/core/categories";
import { findCategoryBySlug, toolsInCategory } from "@/core/catalog";
import { alternates } from "@/core/site";
import { categoryPath } from "@/core/routes";
import { ToolCard } from "@/components/tool/ToolCard";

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
  const tools = toolsInCategory(cat.id);

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-4xl font-extrabold">{cat.name[lang]}</h1>
      <p className="text-graphite mt-2 text-lg">{cat.description[lang]}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} category={cat} locale={lang} />
        ))}
      </div>
    </div>
  );
}
