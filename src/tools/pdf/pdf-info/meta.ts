import { defineTool } from "@/core/define";

export default defineTool({
  id: "pdf-info",
  category: "pdf",
  icon: "pdfInfo",
  slug: {
    tr: "pdf-bilgisi",
    en: "pdf-info"
  },
  name: {
    tr: "PDF bilgisi ve özellikleri",
    en: "PDF info and properties"
  },
  summary: {
    tr: "Sayfa sayısı, boyutlar, yazı tipleri, sürüm ve üst veri",
    en: "Page count, sizes, fonts, version and metadata"
  },
  keywords: {
    tr: [
      "pdf sayfa sayısı",
      "pdf yazı tipleri",
      "pdf boyutu nedir"
    ],
    en: [
      "pdf page count",
      "pdf fonts",
      "pdf properties viewer"
    ]
  },
  howItWorks: {
    tr: "PDF'i bırak; sayfa sayısı, sayfa boyutları (A4, Letter…), PDF sürümü, resim sayısı, yazı tipleri, form alanları, yer imleri, ekli dosyalar, şifreleme ve belge özellikleri listelenir. Yazı tipi yoksa belge büyük ihtimalle taranmıştır.",
    en: "Drop a PDF to list its page count, page sizes (A4, Letter…), PDF version, image count, fonts, form fields, bookmarks, attachments, encryption and document properties. No fonts usually means the document is a scan."
  },
  io: {
    accepts: [
      "application/pdf"
    ],
    produces: []
  },
  chainable: false
});
