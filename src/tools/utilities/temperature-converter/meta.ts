import { defineTool } from "@/core/define";

export default defineTool({
  id: "temperature-converter",
  category: "utilities",
  icon: "thermometer",
  slug: {
    tr: "sicaklik-cevirici",
    en: "temperature-converter"
  },
  name: {
    tr: "Sıcaklık çevirici",
    en: "Temperature converter"
  },
  summary: {
    tr: "Celsius, Fahrenheit, Kelvin ve Rankine arasında çevir",
    en: "Convert Celsius, Fahrenheit, Kelvin and Rankine"
  },
  keywords: {
    tr: [
      "celsius fahrenheit",
      "derece çevir",
      "kelvin"
    ],
    en: [
      "celsius to fahrenheit",
      "fahrenheit to celsius",
      "kelvin converter"
    ]
  },
  howItWorks: {
    tr: "Sıcaklık ölçekleri yalnızca çarpanla değil, kaydırmayla da farklılaştığı için formüller doğrudan uygulanır: °F = °C × 9/5 + 32, K = °C + 273,15. −40'ta Celsius ve Fahrenheit eşittir. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Temperature scales differ by an offset as well as a factor, so the formulas are applied directly: °F = °C × 9/5 + 32, K = °C + 273.15. Celsius and Fahrenheit meet at −40. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
