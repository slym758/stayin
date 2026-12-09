import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-formatter",
  category: "developer",
  icon: "braces",
  slug: { tr: "json-bicimlendir", en: "json-formatter" },
  name: { tr: "JSON biçimlendir", en: "JSON formatter" },
  summary: {
    tr: "JSON'u doğrula, düzenli girintile ya da tek satıra indir",
    en: "Validate JSON, pretty-print it or minify it to one line",
  },
  keywords: {
    tr: ["json", "güzelleştir", "doğrula", "küçült", "minify", "girinti"],
    en: ["json", "beautify", "pretty print", "validate", "minify", "indent"],
  },
  howItWorks: {
    tr: "Metin JSON olarak ayrıştırılır; hata varsa yeri gösterilir. Sonra seçtiğin girintiyle yeniden yazılır, istersen anahtarlar alfabetik sıralanır.",
    en: "The text is parsed as JSON and any error is pointed out. It's then written back with the indent you pick, optionally with keys sorted alphabetically.",
  },
  io: { accepts: ["application/json", "text/plain"], produces: ["application/json"] },
  chainable: true,
  featured: true,
});
