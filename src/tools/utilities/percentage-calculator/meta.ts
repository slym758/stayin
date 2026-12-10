import { defineTool } from "@/core/define";

export default defineTool({
  id: "percentage-calculator",
  category: "utilities",
  icon: "percent",
  slug: {
    tr: "yuzde-hesapla",
    en: "percentage-calculator"
  },
  name: {
    tr: "Yüzde hesaplayıcı",
    en: "Percentage calculator"
  },
  summary: {
    tr: "Yüzde bulma, ekleme, çıkarma ve oran soruları",
    en: "Every common percentage question in one place"
  },
  keywords: {
    tr: [
      "yüzde hesaplama",
      "yüzde kaç",
      "yüzde ekle"
    ],
    en: [
      "percentage calculator",
      "what percent",
      "percent of"
    ]
  },
  howItWorks: {
    tr: "Beş sık soru tek yerde: A'nın %B'si kaç, A B'nin yüzde kaçı, A'ya %B ekle (KDV, zam), A'dan %B çıkar (indirim) ve %B'si A olan sayı. Soruyu seç, iki sayıyı gir.",
    en: "Five common questions in one place: what is B% of A, A is what % of B, add B% to A (tax, raise), subtract B% from A (discount) and A is B% of what. Pick the question and enter two numbers."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
