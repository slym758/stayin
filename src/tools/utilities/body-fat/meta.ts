import { defineTool } from "@/core/define";

export default defineTool({
  id: "body-fat",
  category: "utilities",
  icon: "hFat",
  slug: {
    tr: "vucut-yag-orani-hesapla",
    en: "body-fat-calculator"
  },
  name: {
    tr: "Vücut yağ oranı hesaplayıcı",
    en: "Body fat calculator"
  },
  summary: {
    tr: "Mezura ölçüleriyle yağ oranı, yağ ve yağsız kütle",
    en: "Body fat, fat mass and lean mass from tape measurements"
  },
  keywords: {
    tr: [
      "yağ oranı hesapla",
      "vücut yağ yüzdesi",
      "navy yöntemi"
    ],
    en: [
      "body fat calculator",
      "body fat percentage",
      "navy method"
    ]
  },
  howItWorks: {
    tr: "Boy, boyun ve bel çevresini (kadınlarda kalça da) mezurayla ölçüp gir; ABD Donanması yöntemiyle vücut yağ oranı, sınıfı, yağ kütlesi ve yağsız kütle hesaplanır.",
    en: "Measure height, neck and waist (plus hips for women) with a tape; the US Navy method gives body fat percentage, its category, fat mass and lean mass."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
