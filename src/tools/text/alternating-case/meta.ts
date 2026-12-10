import { defineTool } from "@/core/define";

export default defineTool({
  id: "alternating-case",
  category: "text",
  icon: "txAlt",
  slug: {
    tr: "alternatif-harf-buyuklugu",
    en: "alternating-case"
  },
  name: {
    tr: "aLtErNe harf yazıcı",
    en: "aLtErNaTiNg case"
  },
  summary: {
    tr: "Harfleri sırayla, rastgele ya da ters büyüt",
    en: "Alternate, randomise or invert letter case"
  },
  keywords: {
    tr: [
      "büyük küçük karışık",
      "alay yazısı",
      "harfleri ters çevir"
    ],
    en: [
      "alternating case",
      "mocking text",
      "invert case"
    ]
  },
  howItWorks: {
    tr: "Metni yaz ve düzeni seç: harfler sırayla küçük-büyük (aLtErNe), rastgele ya da tersine (büyük ↔ küçük) çevrilir. Türkçe i/İ ve ı/I doğru dönüştürülür; harf olmayan karakterler aynen kalır.",
    en: "Type text and pick a pattern: letters alternate lower/upper (aLtErNaTe), are randomised, or are inverted (upper ↔ lower). Turkish i/İ and ı/I convert correctly; non-letters stay as they are."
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
