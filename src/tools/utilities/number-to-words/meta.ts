import { defineTool } from "@/core/define";

export default defineTool({
  id: "number-to-words",
  category: "utilities",
  icon: "spellCheck",
  slug: {
    tr: "sayiyi-yaziya-cevir",
    en: "number-to-words"
  },
  name: {
    tr: "Sayıyı yazıya çevir",
    en: "Number to words"
  },
  summary: {
    tr: "Sayıları Türkçe ya da İngilizce kelimelerle yaz",
    en: "Write numbers out in Turkish or English words"
  },
  keywords: {
    tr: [
      "sayıyı yazıya çevir",
      "rakamla yazı",
      "sayı okunuşu"
    ],
    en: [
      "number to words",
      "spell out number",
      "numbers in words"
    ]
  },
  howItWorks: {
    tr: "18 basamağa kadar tam sayılar ve ondalıklı sayılar Türkçe (iki bin yirmi altı) ya da İngilizce (two thousand twenty-six) olarak yazılır. 1.234,56 ve 1,234.56 biçimlerinin ikisi de anlaşılır.",
    en: "Integers up to 18 digits and decimals are written out in Turkish or English (two thousand twenty-six). Both 1.234,56 and 1,234.56 formats are understood."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
