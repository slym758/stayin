import { defineTool } from "@/core/define";

export default defineTool({
  id: "acronym-generator",
  category: "text",
  icon: "txAcronym",
  slug: {
    tr: "kisaltma-olustur",
    en: "acronym-generator"
  },
  name: {
    tr: "Kısaltma oluşturucu",
    en: "Acronym generator"
  },
  summary: {
    tr: "Kelimelerin baş harflerinden kısaltma yap",
    en: "Build an acronym from initial letters"
  },
  keywords: {
    tr: [
      "baş harf kısaltma",
      "kısaltma yap",
      "akronim"
    ],
    en: [
      "acronym generator",
      "initials",
      "abbreviation maker"
    ]
  },
  howItWorks: {
    tr: "Her satırdaki kelimelerin baş harfleri büyük harfle birleştirilir (Türkiye Büyük Millet Meclisi → TBMM). \"ve\", \"ile\", \"of\", \"the\" gibi kısa bağlaçlar istenirse atlanır; harfler arasına nokta konabilir.",
    en: "The first letters of each line's words are joined in capitals (as soon as possible → ASAP). Short joining words like \"and\", \"of\", \"the\" can be skipped and dots added between letters."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
