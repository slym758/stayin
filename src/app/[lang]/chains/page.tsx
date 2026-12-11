import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Link2 } from "lucide-react";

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
      <h1 className="text-[clamp(32px,4.5vw,48px)] font-extrabold tracking-[-0.04em]">{t.chains.title}</h1>
      <div className="glass mt-8 grid justify-items-center gap-3 rounded-[28px] px-6 py-12 text-center">
        <span className="bg-ink text-paper grid size-14 place-items-center rounded-full"><Link2 size={24} aria-hidden="true" /></span>
        <p className="text-graphite max-w-[48ch]">{t.chains.soon}</p>
      </div>
    </div>
  );
}
