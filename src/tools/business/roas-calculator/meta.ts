import { defineTool } from "@/core/define";

export default defineTool({
  id: "roas-calculator",
  category: "business",
  icon: "megaphone",
  slug: {
    tr: "roas-hesapla",
    en: "roas-calculator"
  },
  name: {
    tr: "ROAS hesaplayıcı",
    en: "ROAS calculator"
  },
  summary: {
    tr: "Reklam harcamasının getirisini ve başa baş ROAS'ı hesapla",
    en: "Return on ad spend and your break-even ROAS"
  },
  keywords: {
    tr: [
      "roas",
      "reklam getirisi",
      "reklam kârlılığı"
    ],
    en: [
      "roas calculator",
      "return on ad spend",
      "break even roas"
    ]
  },
  howItWorks: {
    tr: "ROAS = reklamdan gelen ciro / reklam harcaması. Brüt kâr marjını girersen reklamların gerçekten kâr edip etmediği görülür: başa baş ROAS = 1 / marj. ACoS (harcama / ciro) da hesaplanır.",
    en: "ROAS = revenue from ads / ad spend. Enter your gross margin to see whether ads truly make money: break-even ROAS = 1 / margin. ACoS (spend / revenue) is shown too."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
