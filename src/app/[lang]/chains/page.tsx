import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/chains">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).chains.title, robots: { index: false } } : {};
}

export default async function ChainsPage({ params }: PageProps<"/[lang]/chains">) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const t = getDictionary(lang);
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-4xl font-extrabold">{t.chains.title}</h1>
      <p className="border-line text-graphite mt-8 rounded-[12px] border-[1.5px] border-dashed p-8 text-center">{t.chains.soon}</p>
    </div>
  );
}
