import { defineTool } from "@/core/define";

export default defineTool({
  id: "fuel-cost-calculator",
  category: "utilities",
  icon: "fuel",
  slug: {
    tr: "yakit-maliyeti-hesapla",
    en: "fuel-cost-calculator"
  },
  name: {
    tr: "Yakıt maliyeti hesaplayıcı",
    en: "Fuel cost calculator"
  },
  summary: {
    tr: "Yolculuğun yakıt masrafını ve kişi başı payı hesapla",
    en: "Fuel cost of a trip and each person's share"
  },
  keywords: {
    tr: [
      "yakıt hesaplama",
      "benzin masrafı",
      "yol masrafı"
    ],
    en: [
      "fuel cost calculator",
      "trip cost",
      "gas cost"
    ]
  },
  howItWorks: {
    tr: "Mesafe, aracın 100 km'deki ortalama tüketimi ve litre fiyatıyla gereken yakıt ve maliyet hesaplanır; gidiş-dönüş seçeneği ve yol arkadaşlarıyla bölüşme vardır.",
    en: "Distance, your car's average consumption per 100 km and the fuel price give the fuel needed and its cost, with a round-trip option and sharing between passengers."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
