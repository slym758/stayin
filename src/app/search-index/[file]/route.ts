import { buildSearchIndex } from "@/core/catalog";
import { locales, type Locale } from "@/i18n/config";

/** Search keywords as a static, cacheable file per language: /search-index/tr.json */
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((l) => ({ file: `${l}.json` }));
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const locale = (await params).file.replace(/\.json$/, "") as Locale;
  return Response.json(buildSearchIndex(locale));
}
