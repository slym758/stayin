import { defineTool } from "@/core/define";

export default defineTool({
  id: "exponent-calculator",
  category: "utilities",
  icon: "superscript",
  slug: {
    tr: "us-hesapla",
    en: "exponent-calculator"
  },
  name: {
    tr: "Üs ve kök hesaplayıcı",
    en: "Exponent calculator"
  },
  summary: {
    tr: "Bir sayının kuvvetini ve kökünü hesapla",
    en: "Raise a number to a power, or take its root"
  },
  keywords: {
    tr: [
      "üs alma",
      "kuvvet hesapla",
      "kök hesapla"
    ],
    en: [
      "exponent calculator",
      "power calculator",
      "nth root"
    ]
  },
  howItWorks: {
    tr: "Taban ve üs ile kuvvet hesaplanır; tam sayılarda sonuç BigInt ile tam basamaklarıyla verilir, çok büyükse bilimsel gösterime geçilir. Üssün tersiyle kök de hesaplanır (ör. 8 ve 3 için küpkök 2).",
    en: "Base and exponent give the power; for integers the result is exact via BigInt, switching to scientific notation when huge. The root via 1/exponent is shown too (cube root of 8 is 2)."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
