import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-duplicate-lines",
  category: "text",
  icon: "dedupe",
  slug: {
    tr: "tekrar-eden-satirlari-sil",
    en: "remove-duplicate-lines"
  },
  name: {
    tr: "Tekrar eden satırları sil",
    en: "Remove duplicate lines"
  },
  summary: {
    tr: "Her satırın yalnızca ilk geçtiği yeri bırak",
    en: "Keep only the first occurrence of every line"
  },
  keywords: {
    tr: [
      "tekrar eden satır sil",
      "mükerrer satır",
      "listeyi tekilleştir",
      "duplicate sil"
    ],
    en: [
      "remove duplicate lines",
      "dedupe list",
      "unique lines",
      "remove repeated lines"
    ]
  },
  howItWorks: {
    tr: "Satırlar yukarıdan aşağı okunur; daha önce görülmüş bir satır atlanır, ilk görülen kalır ve sıra bozulmaz. İstersen büyük/küçük harf farkını ve satır başı/sonu boşluklarını yok sayabilirsin, böylece 'Elma' ile 'elma ' aynı sayılır. E-posta listeleri, anahtar kelime listeleri ve kopyalanmış tablolar için.",
    en: "Lines are read top to bottom; a line already seen is skipped, the first stays and the order is kept. Optionally ignore case and surrounding spaces so 'Apple' and 'apple ' count as the same. For email lists, keyword lists and pasted tables."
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
