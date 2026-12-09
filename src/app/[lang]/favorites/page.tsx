import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { SavedToolList } from "@/components/tool/SavedToolList";

export async function generateMetadata({ params }: PageProps<"/[lang]/favorites">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).favorites.title, robots: { index: false } } : {};
}

export default function Page() {
  return <SavedToolList kind="favorites" />;
}
