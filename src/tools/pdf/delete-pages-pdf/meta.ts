import { defineTool } from "@/core/define";

export default defineTool({
  id: "delete-pages-pdf",
  category: "pdf",
  icon: "pdfDelete",
  slug: {
    tr: "pdf-sayfa-sil",
    en: "delete-pdf-pages"
  },
  name: {
    tr: "PDF'ten sayfa sil",
    en: "Delete PDF pages"
  },
  summary: {
    tr: "Boş, gereksiz ya da yanlış sayfaları kaldır",
    en: "Remove blank, unwanted or wrong pages"
  },
  keywords: {
    tr: [
      "pdf sayfa kaldır",
      "pdf'ten sayfa çıkarma",
      "pdf sayfa silme"
    ],
    en: [
      "remove pdf pages",
      "delete page from pdf",
      "pdf page remover"
    ]
  },
  howItWorks: {
    tr: "Silinecek sayfaları 2, 5-7 gibi yaz; geri kalan sayfalar sırası bozulmadan yeni bir PDF'e aktarılır. Bütün sayfaları seçersen uyarı verir. Dosya cihazından çıkmaz.",
    en: "Type the pages to delete, like 2, 5-7; the remaining pages are copied in their original order into a new PDF. You are warned if every page is selected. The file never leaves your device."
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
