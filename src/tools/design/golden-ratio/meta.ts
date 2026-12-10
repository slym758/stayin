import { defineTool } from "@/core/define";

export default defineTool({
  id: "golden-ratio",
  category: "design",
  icon: "utGolden",
  slug: {
    tr: "altin-oran-hesapla",
    en: "golden-ratio-calculator"
  },
  name: {
    tr: "Altın oran hesaplayıcı",
    en: "Golden ratio calculator"
  },
  summary: {
    tr: "Bir uzunluğu 1,618 oranında böl ya da büyüt",
    en: "Split or extend a length by 1.618"
  },
  keywords: {
    tr: [
      "altın oran",
      "fibonacci oranı",
      "phi hesapla"
    ],
    en: [
      "golden ratio",
      "phi calculator",
      "1.618"
    ]
  },
  howItWorks: {
    tr: "Bir değer gir; altın orana göre büyük ve küçük parçası, φ ile çarpılmış ve bölünmüş hâli ve iki yönde ölçek dizisi hesaplanır. Sayfa düzeni, logo, fotoğraf kırpma ve yazı boyutlarında uyumlu oranlar için.",
    en: "Enter a value to get its larger and smaller golden-ratio parts, the value times and divided by φ, and a scale in both directions. For layouts, logos, photo crops and type sizes."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
