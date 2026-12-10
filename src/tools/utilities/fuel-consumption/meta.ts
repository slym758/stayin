import { defineTool } from "@/core/define";

export default defineTool({
  id: "fuel-consumption",
  category: "utilities",
  icon: "eFuelUse",
  slug: {
    tr: "yakit-tuketimi-hesapla",
    en: "fuel-consumption-calculator"
  },
  name: {
    tr: "Yakıt tüketimi (L/100 km)",
    en: "Fuel consumption (L/100 km)"
  },
  summary: {
    tr: "Aracın 100 km'de kaç litre yaktığını ve km maliyetini bul",
    en: "Find litres per 100 km, mpg and cost per km"
  },
  keywords: {
    tr: [
      "100 km de kaç litre",
      "yakıt tüketimi hesaplama",
      "araç ne kadar yakıyor"
    ],
    en: [
      "fuel consumption",
      "l/100km to mpg",
      "fuel economy"
    ]
  },
  howItWorks: {
    tr: "Gidilen yolu ve harcanan yakıtı gir; L/100 km, km/L ve ABD ile İngiltere mpg değerleri hesaplanır. Litre fiyatını girersen kilometre ve 100 km başına maliyet de gösterilir.",
    en: "Enter distance and fuel used to get L/100 km, km/L and US and UK mpg. Add the price per litre to see cost per km and per 100 km."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
