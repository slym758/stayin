import { defineTool } from "@/core/define";

export default defineTool({
  id: "octal-converter",
  category: "developer",
  icon: "binary",
  slug: {
    tr: "metin-sekizlik-cevirici",
    en: "text-to-octal"
  },
  name: {
    tr: "Metin ⇄ sekizlik (octal)",
    en: "Text ⇄ octal"
  },
  summary: {
    tr: "Metnin baytlarını sekizlik tabanda yaz ya da geri çevir",
    en: "Write text's bytes in octal, or convert back"
  },
  keywords: {
    tr: [
      "octal çevir",
      "sekizlik taban",
      "metin octal"
    ],
    en: [
      "text to octal",
      "octal to text",
      "octal converter"
    ]
  },
  howItWorks: {
    tr: "UTF-8 baytları üç haneli sekizlik sayılara (A = 101) çevrilir; ters yönde sekizlik sayılar yeniden metne birleştirilir. Unix izinleri ve eski C kaçışlarıyla (\\101) çalışırken işe yarar.",
    en: "UTF-8 bytes become three-digit octal numbers (A = 101); in reverse, octal numbers are joined back into text. Useful with Unix permissions and old C escapes (\\101)."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
