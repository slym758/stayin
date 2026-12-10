import { defineTool } from "@/core/define";

export default defineTool({
  id: "header-footer-pdf",
  category: "pdf",
  icon: "pdfHeader",
  slug: {
    tr: "pdf-ust-alt-bilgi",
    en: "pdf-header-footer"
  },
  name: {
    tr: "PDF'e üst ve alt bilgi ekle",
    en: "Add header and footer to PDF"
  },
  summary: {
    tr: "Her sayfaya dosya adı, tarih ve sayfa numarası yaz",
    en: "Put file name, date and page numbers on every page"
  },
  keywords: {
    tr: [
      "pdf antet",
      "pdf sayfa altı yazı",
      "pdf'e tarih ekle"
    ],
    en: [
      "pdf header",
      "pdf footer",
      "add date to pdf"
    ]
  },
  howItWorks: {
    tr: "Sayfanın üst ve altındaki altı noktaya (sol, orta, sağ) metin yaz. {n} sayfa numarası, {total} toplam sayfa, {date} tarih, {file} dosya adı olur. Türkçe karakterler desteklenir; döndürülmüş sayfalarda yazı düz durur.",
    en: "Write text in any of six spots at the top and bottom (left, centre, right). {n} becomes the page number, {total} the page count, {date} the date and {file} the file name. Non-English characters work, and text stays upright on rotated pages."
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
