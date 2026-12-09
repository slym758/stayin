import { defineTool } from "@/core/define";

export default defineTool({
  id: "line-tools",
  category: "text",
  icon: "sort",
  slug: { tr: "satir-duzenle", en: "sort-lines" },
  name: { tr: "Satırları sırala ve tekrarları sil", en: "Sort lines and remove duplicates" },
  summary: { tr: "Listeyi alfabetik sırala, tekrar eden ve boş satırları temizle", en: "Sort a list alphabetically and clean out duplicate and empty lines" },
  keywords: { tr: ["tekrar sil", "alfabetik sırala", "liste sırala", "boş satır sil", "karıştır"], en: ["remove duplicates", "alphabetize", "sort list", "remove empty lines", "shuffle lines"] },
  howItWorks: {
    tr: "Her satır ayrı bir öğe sayılır. Sıralama dilin alfabesine uyar (ç, ğ, ş doğru yerde) ve sayıları doğal sırayla dizer: madde2, madde10'dan önce gelir.",
    en: "Each line is one item. Sorting follows the language's alphabet and orders numbers naturally, so item2 comes before item10.",
  },
  io: { accepts: ["text/plain", "text/csv"], produces: ["text/plain"] },
  chainable: true,
});
