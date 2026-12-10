import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-empty-lines",
  category: "text",
  icon: "emptyLines",
  slug: {
    tr: "bos-satirlari-sil",
    en: "remove-empty-lines"
  },
  name: {
    tr: "Boş satırları sil",
    en: "Remove empty lines"
  },
  summary: {
    tr: "Metindeki bütün boş satırları kaldır",
    en: "Delete every blank line from text"
  },
  keywords: {
    tr: [
      "boş satır sil",
      "satır arası boşluk kaldır",
      "boş satırları temizle"
    ],
    en: [
      "remove empty lines",
      "delete blank lines",
      "remove line gaps"
    ]
  },
  howItWorks: {
    tr: "Hiç karakter içermeyen satırlar silinir. 'Yalnızca boşluk içeren satırları da sil' açıksa, içinde sadece boşluk ya da sekme olan, gözle boş görünen satırlar da gider. Kalan satırların sırası ve içeriği korunur.",
    en: "Lines with no characters are removed. With 'Also remove lines with only spaces' on, lines that look empty but hold spaces or tabs go too. The remaining lines keep their order and content."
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
