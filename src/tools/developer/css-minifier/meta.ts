import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-minifier",
  category: "developer",
  icon: "minimize",
  slug: {
    tr: "css-kucult",
    en: "css-minifier"
  },
  name: {
    tr: "CSS küçültücü",
    en: "CSS minifier"
  },
  summary: {
    tr: "CSS'i yorum ve boşluklardan arındırıp küçült",
    en: "Make CSS smaller by stripping comments and whitespace"
  },
  keywords: {
    tr: [
      "css küçült",
      "css sıkıştır",
      "minify css"
    ],
    en: [
      "css minifier",
      "minify css",
      "compress css"
    ]
  },
  howItWorks: {
    tr: "Yorumlar ve gereksiz boşluklar silinir, son noktalı virgüller ve 0px gibi birimler kısaltılır; tırnak içindeki metinlere ve url() adreslerine dokunulmaz. /*! ile başlayan lisans yorumları isteğe bağlı korunur.",
    en: "Comments and needless whitespace are removed and final semicolons and units like 0px are shortened, while strings and url() addresses are left alone. /*! license comments can be kept."
  },
  io: {
    accepts: [
      "text/css",
      "text/plain"
    ],
    produces: [
      "text/css"
    ]
  },
  chainable: true
});
