import { defineTool } from "@/core/define";

export default defineTool({
  id: "pdf-remove-metadata",
  category: "pdf",
  icon: "pdfClean",
  slug: {
    tr: "pdf-ust-veri-sil",
    en: "remove-pdf-metadata"
  },
  name: {
    tr: "PDF üst verisini temizle",
    en: "Remove PDF metadata"
  },
  summary: {
    tr: "Yazar, başlık, program ve tarih bilgilerini sil",
    en: "Strip author, title, software and date details"
  },
  keywords: {
    tr: [
      "pdf yazar bilgisi sil",
      "pdf özellikleri temizle",
      "pdf gizlilik"
    ],
    en: [
      "remove pdf metadata",
      "clean pdf properties",
      "pdf author remove"
    ]
  },
  howItWorks: {
    tr: "Belge özelliklerindeki başlık, yazar, konu, anahtar kelimeler, oluşturan program, tarihler ve XMP üst verisi silinir. Sayfa içeriği değişmez. Bir PDF'i paylaşmadan önce kimin, hangi programla, ne zaman hazırladığını gizlemek için.",
    en: "Title, author, subject, keywords, creating software, dates and XMP metadata are removed from the document properties; page content is untouched. Hide who made a PDF, with what and when, before you share it."
  },
  io: {
    accepts: [
      "application/pdf"
    ],
    produces: [
      "application/pdf"
    ],
    multiple: true
  },
  chainable: true
});
