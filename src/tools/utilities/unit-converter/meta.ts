import { defineTool } from "@/core/define";

export default defineTool({
  id: "unit-converter",
  category: "utilities",
  icon: "arrowLeftRight",
  slug: {
    tr: "birim-cevirici",
    en: "unit-converter"
  },
  name: {
    tr: "Birim çevirici",
    en: "Unit converter"
  },
  summary: {
    tr: "Uzunluk, ağırlık, sıcaklık, hız, alan, hacim, veri, zaman, basınç ve enerji",
    en: "Length, weight, temperature, speed, area, volume, data, time, pressure and energy"
  },
  keywords: {
    tr: [
      "birim çevirme",
      "ölçü birimi",
      "dönüştürücü"
    ],
    en: [
      "unit converter",
      "metric converter",
      "conversion calculator"
    ]
  },
  howItWorks: {
    tr: "On ölçü türü ve 100'e yakın birim tek sayfada: metrik ve imparatorluk birimleri, dönüm gibi yerel birimler ve 1000 ile 1024 tabanlı veri birimleri. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Ten quantities and about a hundred units in one place: metric and imperial units, local ones like the dönüm, and both 1000- and 1024-based data units. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
