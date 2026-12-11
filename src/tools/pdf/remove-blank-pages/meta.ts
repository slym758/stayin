import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-blank-pages",
  category: "pdf",
  icon: "pdfBlank",
  slug: {
    tr: "pdf-bos-sayfa-sil",
    en: "remove-blank-pages-pdf"
  },
  name: {
    tr: "PDF boş sayfaları sil",
    en: "Remove blank pages from PDF"
  },
  summary: {
    tr: "Boş ya da neredeyse boş sayfaları otomatik bul ve çıkar",
    en: "Find and drop blank or nearly blank pages automatically"
  },
  keywords: {
    tr: [
      "pdf boş sayfa kaldır",
      "taranmış pdf boş sayfa",
      "pdf beyaz sayfa sil"
    ],
    en: [
      "remove blank pages pdf",
      "delete empty pages",
      "scanned pdf blank pages"
    ]
  },
  howItWorks: {
    tr: "Her sayfa küçük boyutta çizilir ve mürekkepli piksel oranı ölçülür; oranı eşiğin altında kalan sayfalar boş sayılıp çıkarılır. Çift taraflı taramalardaki boş arka yüzleri temizlemek için. Eşiği artırarak lekeli boş sayfaları da yakalayabilirsin.",
    en: "Each page is drawn at a small size and the share of inked pixels measured; pages under the threshold count as blank and are removed. Cleans the empty backs of duplex scans. Raise the threshold to catch blanks with specks."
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
