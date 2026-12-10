import { defineTool } from "@/core/define";

export default defineTool({
  id: "wrap-text",
  category: "text",
  icon: "txWrap",
  slug: {
    tr: "metni-satira-sar",
    en: "wrap-text"
  },
  name: {
    tr: "Metni satıra sar",
    en: "Wrap text"
  },
  summary: {
    tr: "Uzun satırları belirli genişlikte böl",
    en: "Break long lines at a set width"
  },
  keywords: {
    tr: [
      "satır sarma",
      "metin genişliği",
      "satır uzunluğu"
    ],
    en: [
      "word wrap",
      "wrap text at width",
      "line length"
    ]
  },
  howItWorks: {
    tr: "Satır genişliğini karakter olarak seç; metin kelimeler bölünmeden o genişlikte yeni satırlara sarılır. İstersen sığmayan uzun kelimeler de bölünür. Commit mesajı, e-posta ve düz metin belgeler için.",
    en: "Choose a line width in characters and text wraps onto new lines without splitting words; optionally long words are split too. For commit messages, email and plain-text documents."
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
