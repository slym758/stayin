import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-minifier",
  category: "data",
  icon: "minimize",
  slug: {
    tr: "json-kucult",
    en: "json-minifier"
  },
  name: {
    tr: "JSON küçültücü",
    en: "JSON minifier"
  },
  summary: {
    tr: "JSON'daki bütün boşlukları kaldırıp tek satıra indir",
    en: "Strip all whitespace from JSON onto one line"
  },
  keywords: {
    tr: [
      "json küçült",
      "json tek satır",
      "minify json"
    ],
    en: [
      "json minifier",
      "minify json",
      "compact json"
    ]
  },
  howItWorks: {
    tr: "JSON doğrulanır ve girintiler, satır sonları kaldırılarak tek satır halinde yazılır; değerler değişmez. Hatalı JSON'da sorunun satır ve sütunu gösterilir. API isteklerine, ortam değişkenlerine ya da yapılandırmalara gömmek için.",
    en: "The JSON is validated and written on one line without indentation or line breaks; values don't change. Invalid JSON shows the line and column of the problem. For embedding in API calls, environment variables or configs."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/json"
    ]
  },
  chainable: true
});
