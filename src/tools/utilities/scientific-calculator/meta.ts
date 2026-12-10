import { defineTool } from "@/core/define";

export default defineTool({
  id: "scientific-calculator",
  category: "utilities",
  icon: "calculator",
  slug: {
    tr: "bilimsel-hesap-makinesi",
    en: "scientific-calculator"
  },
  name: {
    tr: "Bilimsel hesap makinesi",
    en: "Scientific calculator"
  },
  summary: {
    tr: "Trigonometri, logaritma, üs, faktöriyel ve geçmiş kaydı",
    en: "Trig, logs, powers, factorials and a history"
  },
  keywords: {
    tr: [
      "bilimsel hesap makinesi",
      "online hesap makinesi",
      "sin cos tan"
    ],
    en: [
      "scientific calculator",
      "online calculator",
      "trig calculator"
    ]
  },
  howItWorks: {
    tr: "Tuşlarla ya da klavyeyle ifade yaz: 2(3+4), sin30, 5!, √2, 2^10, 15%. İşlem önceliğine uyulur, sonuç yazarken önizlenir. Derece ve radyan arasında geçiş yapabilir, önceki sonucu 'ans' ile kullanabilirsin. Hesaplar güvenli bir ayrıştırıcıyla yapılır, sonuçlar geçmişte listelenir.",
    en: "Type with the keypad or keyboard: 2(3+4), sin30, 5!, √2, 2^10, 15%. Operator precedence is respected and the result previews as you type. Switch between degrees and radians and reuse the last result as 'ans'. A safe parser does the math and results are kept in a history."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
