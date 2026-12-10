import { defineTool } from "@/core/define";

export default defineTool({
  id: "quadratic-solver",
  category: "utilities",
  icon: "squareRoot",
  slug: {
    tr: "ikinci-derece-denklem",
    en: "quadratic-equation-solver"
  },
  name: {
    tr: "İkinci derece denklem çözücü",
    en: "Quadratic equation solver"
  },
  summary: {
    tr: "ax² + bx + c = 0 köklerini, diskriminantı ve tepe noktasını bul",
    en: "Roots, discriminant and vertex of ax² + bx + c = 0"
  },
  keywords: {
    tr: [
      "ikinci derece denklem",
      "diskriminant",
      "kök bulma"
    ],
    en: [
      "quadratic solver",
      "quadratic formula",
      "solve quadratic equation"
    ]
  },
  howItWorks: {
    tr: "Δ = b² − 4ac hesaplanır; Δ pozitifse iki gerçek kök, sıfırsa çakışık kök, negatifse karmaşık kökler (a ± bi) verilir. Parabolün tepe noktası da gösterilir. a = 0 ise denklem doğrusal olarak çözülür.",
    en: "Δ = b² − 4ac is calculated: two real roots if positive, one repeated root if zero, complex roots (a ± bi) if negative. The parabola's vertex is shown too. If a = 0 it is solved as a linear equation."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
