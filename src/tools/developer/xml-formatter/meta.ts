import { defineTool } from "@/core/define";

export default defineTool({
  id: "xml-formatter",
  category: "developer",
  icon: "fileCode",
  slug: {
    tr: "xml-duzenle",
    en: "xml-formatter"
  },
  name: {
    tr: "XML biçimlendirici",
    en: "XML formatter"
  },
  summary: {
    tr: "XML'i girintili düzenle ya da tek satıra küçült",
    en: "Pretty-print or minify XML"
  },
  keywords: {
    tr: [
      "xml düzenle",
      "xml güzelleştir",
      "xml küçült"
    ],
    en: [
      "xml formatter",
      "pretty print xml",
      "minify xml"
    ]
  },
  howItWorks: {
    tr: "Düzenle kipinde her öğe kendi satırına alınıp girintilenir, kısa metinli öğeler tek satırda kalır; küçült kipinde etiketler arasındaki boşluklar ve yorumlar atılır. CDATA blokları ve XML bildirimi korunur.",
    en: "Pretty-print puts each element on its own indented line, keeping short text elements on one line; minify removes whitespace between tags and comments. CDATA sections and the XML declaration are kept."
  },
  io: {
    accepts: [
      "application/xml",
      "text/xml",
      "text/plain"
    ],
    produces: [
      "application/xml"
    ]
  },
  chainable: true
});
