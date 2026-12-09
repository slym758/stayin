import type { Metadata } from "next";
import { LocaleRedirect } from "./LocaleRedirect";
import { locales, localeNames } from "@/i18n/config";
import { siteUrl } from "@/core/site";

export const metadata: Metadata = {
  title: "Stayin",
  icons: { icon: "/icon.svg" },
  alternates: { canonical: `${siteUrl}/en/`, languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/`])) },
};

/** "/" has no language: send visitors to their browser's language (static, no server). */
export default function RootPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <LocaleRedirect />
      <div>
        <p className="font-display text-3xl font-extrabold">stayin</p>
        <ul className="mt-4 flex justify-center gap-3">
          {locales.map((l) => (
            <li key={l}>
              <a href={`/${l}/`} hrefLang={l} className="underline underline-offset-4">{localeNames[l]}</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
