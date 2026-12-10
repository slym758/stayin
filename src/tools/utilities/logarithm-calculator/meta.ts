import { defineTool } from "@/core/define";

export default defineTool({
  id: "logarithm-calculator",
  category: "utilities",
  icon: "function",
  slug: {
    tr: "logaritma-hesapla",
    en: "logarithm-calculator"
  },
  name: {
    tr: "Logaritma hesaplayıcı",
    en: "Logarithm calculator"
  },
  summary: {
    tr: "Herhangi bir tabanda logaritma, ln, log₁₀ ve log₂",
    en: "Log in any base, plus ln, log₁₀ and log₂"
  },
  keywords: {
    tr: [
      "logaritma",
      "ln hesapla",
      "log hesapla"
    ],
    en: [
      "logarithm calculator",
      "log base",
      "natural log"
    ]
  },
  howItWorks: {
    tr: "log_b(x) = ln(x) / ln(b) ile istediğin tabanda logaritma hesaplanır; doğal logaritma, 10 ve 2 tabanında sonuçlar da yanında gösterilir.",
    en: "log_b(x) = ln(x) / ln(b) gives the logarithm in any base; the natural log and base-10 and base-2 results are shown alongside."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
