import { defineTool } from "@/core/define";

export default defineTool({
  id: "unicode-converter",
  category: "developer",
  icon: "languages",
  slug: {
    tr: "unicode-kacis-cevirici",
    en: "unicode-escape"
  },
  name: {
    tr: "Unicode kaçış dönüştürücü",
    en: "Unicode escape converter"
  },
  summary: {
    tr: "Metni \\u00E7 kaçışlarına ve geri çevir",
    en: "Turn text into \\u00E9 escapes and back"
  },
  keywords: {
    tr: [
      "unicode kaçış",
      "\\u çevir",
      "unicode escape"
    ],
    en: [
      "unicode escape",
      "unicode unescape",
      "\\u converter"
    ]
  },
  howItWorks: {
    tr: "ASCII dışındaki karakterler JavaScript, Java ve JSON'da kullanılan \\uXXXX biçimine çevrilir; emoji için vekil çift (\\uD83D\\uDE42) ya da \\u{1F642} seçilebilir. Çözme yönünde \\u, \\u{}, \\x, U+ ve &#x; biçimlerinin hepsi tanınır.",
    en: "Non-ASCII characters become the \\uXXXX form used by JavaScript, Java and JSON; emoji can be written as a surrogate pair (\\uD83D\\uDE42) or \\u{1F642}. When decoding, \\u, \\u{}, \\x, U+ and &#x; forms are all understood."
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
