import { defineTool } from "@/core/define";

export default defineTool({
  id: "line-numbers",
  category: "text",
  icon: "listOrdered",
  slug: {
    tr: "satir-numarasi-ekle",
    en: "add-line-numbers"
  },
  name: {
    tr: "Satır numarası ekle veya sil",
    en: "Add or remove line numbers"
  },
  summary: {
    tr: "Satırları numarala ya da var olan numaraları temizle",
    en: "Number lines or strip existing numbers"
  },
  keywords: {
    tr: [
      "satır numarası",
      "satırları numarala",
      "numaralı liste"
    ],
    en: [
      "line numbers",
      "number lines",
      "numbered list",
      "remove line numbers"
    ]
  },
  howItWorks: {
    tr: "Ekleme kipinde başlangıç numarasını, ayırıcıyı (1. 1) 1: sekme) ve sıfırla hizalamayı (01, 02…) seçebilir, boş satırları atlayabilirsin. Silme kipinde satır başındaki '12.', '3)', '7:' gibi numaralar temizlenir; koddan ya da belgelerden kopyalanan numaralı satırları düzeltmek için.",
    en: "When adding, pick the start number, separator (1. 1) 1: tab) and zero padding (01, 02…), and skip empty lines if you like. When removing, numbers like '12.', '3)' or '7:' at the start of lines are cleaned off; handy for numbered lines copied from code or documents."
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
