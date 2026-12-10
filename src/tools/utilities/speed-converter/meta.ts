import { defineTool } from "@/core/define";

export default defineTool({
  id: "speed-converter",
  category: "utilities",
  icon: "gauge",
  slug: {
    tr: "hiz-cevirici",
    en: "speed-converter"
  },
  name: {
    tr: "Hız çevirici",
    en: "Speed converter"
  },
  summary: {
    tr: "km/sa, m/s, mil/sa ve knot arasında çevir",
    en: "Convert km/h, m/s, mph and knots"
  },
  keywords: {
    tr: [
      "km saat mil",
      "knot",
      "hız dönüştür"
    ],
    en: [
      "kmh to mph",
      "mph to kmh",
      "knots converter"
    ]
  },
  howItWorks: {
    tr: "Metre/saniye, kilometre/saat, mil/saat, knot, fit/saniye ile mach ve ışık hızı arasında çeviri yapılır. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Metres per second, km/h, mph, knots, feet per second, mach and the speed of light. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
