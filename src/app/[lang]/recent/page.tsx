import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { SavedToolList } from "@/components/tool/SavedToolList";

export async function generateMetadata({ params }: PageProps<"/[lang]/recent">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: getDictionary(lang).recent.title, robots: { index: false } } : {};
}

export default function Page() {
  return <SavedToolList kind="recent" />;
}
