import { defineTool } from "@/core/define";

export default defineTool({
  id: "page-numbers",
  category: "pdf",
  icon: "pagenum",
  slug: { tr: "pdf-sayfa-numarasi-ekle", en: "add-page-numbers" },
  name: { tr: "PDF'e sayfa numarası ekle", en: "Add page numbers to PDF" },
  summary: { tr: "Sayfalara \"3 / 12\" ya da \"Sayfa 3\" gibi numaralar yerleştir", en: "Put numbers like \"3 / 12\" or \"Page 3\" on every page" },
  keywords: { tr: ["sayfa numarası", "pdf numaralandır", "sayfa no", "tez sayfa numarası"], en: ["page numbers", "number pdf pages", "pagination", "bates numbering"] },
  howItWorks: {
    tr: "Numaralar gerçek metin olarak eklenir, resim olarak değil; baskıda keskin görünür ve aranabilir. Türkçe karakter destekleyen açık lisanslı Liberation Sans yazı tipi kullanılır. Kapak sayfasını atlayabilir, numaraya istediğin sayıdan başlayabilirsin.",
    en: "Numbers are added as real text, not pictures, so they print sharp and are searchable. The open-licence Liberation Sans font is used, which covers accented letters. Skip the cover and start from any number you like.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"], multiple: true },
  chainable: true,
  worker: true,
});
