import { defineTool } from "@/core/define";

export default defineTool({
  id: "crop-pdf",
  category: "pdf",
  icon: "pdfCrop",
  slug: {
    tr: "pdf-kirp",
    en: "crop-pdf"
  },
  name: {
    tr: "PDF kenarlarını kırp",
    en: "Crop PDF margins"
  },
  summary: {
    tr: "Sayfa kenarlarındaki boşluğu milimetreyle kes",
    en: "Trim the edges of pages by millimetres"
  },
  keywords: {
    tr: [
      "pdf kenar boşluğu kes",
      "pdf sayfa kırpma",
      "beyaz kenar sil"
    ],
    en: [
      "crop pdf",
      "trim pdf margins",
      "pdf cropper"
    ]
  },
  howItWorks: {
    tr: "Her kenar için milimetre gir; sayfaların görünür alanı daraltılır. İstersen yalnız belirli sayfaları kırp. Kesilen kısım gizlenir ama dosyada durur; gizli bilgi kaldırmak için değil, görünümü düzeltmek içindir.",
    en: "Enter millimetres for each edge and the visible area of the pages shrinks. You can crop only certain pages. The cut area is hidden but stays in the file, so use this for layout, not to remove sensitive content."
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
