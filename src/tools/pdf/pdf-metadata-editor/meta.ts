import { defineTool } from "@/core/define";

export default defineTool({
  id: "pdf-metadata-editor",
  category: "pdf",
  icon: "pdfMetaEdit",
  slug: {
    tr: "pdf-ust-veri-duzenle",
    en: "pdf-metadata-editor"
  },
  name: {
    tr: "PDF üst verisini düzenle",
    en: "Edit PDF metadata"
  },
  summary: {
    tr: "Başlık, yazar, konu ve anahtar kelimeleri değiştir",
    en: "Change the title, author, subject and keywords"
  },
  keywords: {
    tr: [
      "pdf başlık değiştir",
      "pdf yazar değiştir",
      "pdf özellikleri düzenle"
    ],
    en: [
      "edit pdf metadata",
      "change pdf title",
      "pdf author change"
    ]
  },
  howItWorks: {
    tr: "PDF'i aç; mevcut başlık, yazar, konu, anahtar kelimeler ve program bilgisi alanlara gelir. Değiştirip kaydet; eski XMP üst verisi silinir, sayfa içeriği aynı kalır. Arama motorlarında ve PDF okuyucularda görünen başlığı düzeltmek için.",
    en: "Open a PDF and its title, author, subject, keywords and software fields are filled in. Edit and save; old XMP metadata is removed and page content stays the same. Fix the title search engines and PDF readers show."
  },
  io: {
    accepts: [
      "application/pdf"
    ],
    produces: []
  },
  chainable: false
});
