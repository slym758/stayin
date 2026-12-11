import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVariables } from "../fonts";
import { themeScript } from "../theme-script";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { I18nProvider } from "@/i18n/client";
import { buildCatalog } from "@/core/catalog";
import { CatalogProvider } from "@/components/CatalogProvider";
import { AppShell } from "@/components/shell/AppShell";
import { LocaleMemory } from "@/components/shell/LocaleMemory";
import { ICON_SPRITE } from "@/components/ui/Icon";
import { siteUrl } from "@/core/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${t.meta.siteName} · ${t.meta.tagline}`,
      template: `%s · ${t.meta.siteName}`,
    },
    description: t.meta.description,
    applicationName: t.meta.siteName,
    icons: { icon: "/icon.svg" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8ebf4" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d18" },
  ],
};

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Every tool icon comes from this one cached file; ask for it early. */}
        <link
          rel="preload"
          href={ICON_SPRITE}
          as="image"
          type="image/svg+xml"
        />
      </head>
      <body>
        <I18nProvider locale={lang}>
          <CatalogProvider catalog={buildCatalog(lang)} locale={lang}>
            <LocaleMemory />
            <AppShell>{children}</AppShell>
          </CatalogProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
