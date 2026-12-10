import { defineTool } from "@/core/define";

export default defineTool({
  id: "html-minifier",
  category: "developer",
  icon: "minimize",
  slug: {
    tr: "html-kucult",
    en: "html-minifier"
  },
  name: {
    tr: "HTML küçültücü",
    en: "HTML minifier"
  },
  summary: {
    tr: "HTML'den yorumları ve gereksiz boşlukları at",
    en: "Remove comments and extra whitespace from HTML"
  },
  keywords: {
    tr: [
      "html küçült",
      "html sıkıştır",
      "minify html"
    ],
    en: [
      "html minifier",
      "minify html",
      "compress html"
    ]
  },
  howItWorks: {
    tr: "Yorumlar silinir (koşullu IE yorumları hariç), etiketler arasındaki boşluklar kaldırılır ve metindeki çoklu boşluklar teke indirilir. <pre>, <textarea>, <script> ve <style> içeriği bozulmadan korunur.",
    en: "Comments are removed (except conditional IE comments), whitespace between tags goes and runs of spaces in text become one. The contents of <pre>, <textarea>, <script> and <style> are kept intact."
  },
  io: {
    accepts: [
      "text/html",
      "text/plain"
    ],
    produces: [
      "text/html"
    ]
  },
  chainable: true
});
