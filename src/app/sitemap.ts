import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { categories, getCategory } from "@/core/categories";
import { toolMetas } from "@/core/catalog";
import { categoryPath, homePath, toolPath } from "@/core/routes";
import { siteUrl } from "@/core/site";
import type { Locale } from "@/i18n/config";

export const dynamic = "force-static";

function entry(pathFor: (l: Locale) => string): MetadataRoute.Sitemap {
  return locales.map((l) => ({
    url: `${siteUrl}${pathFor(l)}`,
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}${pathFor(x)}`])) },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry(homePath),
    ...categories.flatMap((c) => entry((l) => categoryPath(l, c))),
    ...toolMetas.flatMap((t) => entry((l) => toolPath(l, getCategory(t.category)!, t))),
  ];
}
