import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-sort-keys",
  category: "data",
  icon: "alignJ",
  slug: {
    tr: "json-anahtar-sirala",
    en: "json-sort-keys"
  },
  name: {
    tr: "JSON anahtarlarını sırala",
    en: "JSON sort keys"
  },
  summary: {
    tr: "Her düzeydeki anahtarları alfabetik sıraya diz",
    en: "Alphabetize keys at every level"
  },
  keywords: {
    tr: [
      "json sırala",
      "json anahtar",
      "json düzenle"
    ],
    en: [
      "json sort keys",
      "sort json",
      "alphabetize json"
    ]
  },
  howItWorks: {
    tr: "Nesnelerin anahtarları iç içe her düzeyde alfabetik sıralanır; dizilerin sırası korunur. İki JSON dosyasını karşılaştırmadan önce ya da yapılandırma dosyalarını düzenli tutmak için; farklar böylece yalnızca gerçek değişiklikleri gösterir.",
    en: "Object keys are sorted alphabetically at every nesting level; array order is kept. Use before comparing two JSON files or to keep configs tidy, so diffs show only real changes."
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
