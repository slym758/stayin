import { defineTool } from "@/core/define";

export default defineTool({
  id: "electricity-cost-calculator",
  category: "utilities",
  icon: "plug",
  slug: {
    tr: "elektrik-tuketimi-hesapla",
    en: "electricity-cost-calculator"
  },
  name: {
    tr: "Elektrik tüketimi hesaplayıcı",
    en: "Electricity cost calculator"
  },
  summary: {
    tr: "Bir cihazın ne kadar elektrik harcadığını ve maliyetini bul",
    en: "How much energy an appliance uses and what it costs"
  },
  keywords: {
    tr: [
      "elektrik tüketimi",
      "kwh hesaplama",
      "fatura hesapla"
    ],
    en: [
      "electricity cost calculator",
      "kwh calculator",
      "appliance energy cost"
    ]
  },
  howItWorks: {
    tr: "Cihazın gücü (watt), günlük kullanım süresi ve kWh fiyatıyla tüketim ve maliyet hesaplanır; günlük ve aynı kullanımla yıllık tutar da gösterilir. Klima, ısıtıcı ve bilgisayar gibi cihazların faturaya etkisini görmek için.",
    en: "The appliance's power (watts), daily hours of use and the price per kWh give its energy use and cost, plus daily and yearly figures at the same usage. See what heaters, air conditioners or PCs add to your bill."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
