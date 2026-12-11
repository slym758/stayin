import { defineTool } from "@/core/define";

export default defineTool({
  id: "number-formatter",
  category: "developer",
  icon: "dvNumFmt",
  slug: {
    tr: "sayi-bicimlendir",
    en: "number-formatter"
  },
  name: {
    tr: "Sayı biçimlendirici",
    en: "Number formatter"
  },
  summary: {
    tr: "Binlik ve ondalık ayırıcıları ülkeye göre düzenle",
    en: "Format thousands and decimal separators by locale"
  },
  keywords: {
    tr: [
      "sayı formatı",
      "binlik ayırıcı",
      "virgül nokta değiştir"
    ],
    en: [
      "number formatter",
      "thousands separator",
      "format numbers"
    ]
  },
  howItWorks: {
    tr: "Alt alta sayıları yapıştır; 1.234,56 ya da 1,234.56 gibi karışık yazımlar otomatik okunur ve seçtiğin biçime (Türkçe, İngilizce, İsviçre, Fransız, ayırıcısız ya da kısa \"1,2 Mn\") çevrilir. Ondalık basamak sayısını belirleyebilirsin.",
    en: "Paste numbers one per line; mixed styles like 1.234,56 or 1,234.56 are read automatically and rewritten in the format you choose (Turkish, English, Swiss, French, plain or compact \"1.2M\"). You can set the number of decimals."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
