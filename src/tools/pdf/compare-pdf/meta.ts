import { defineTool } from "@/core/define";

export default defineTool({
  id: "compare-pdf",
  category: "pdf",
  icon: "pdfCompare",
  slug: {
    tr: "pdf-karsilastir",
    en: "compare-pdf"
  },
  name: {
    tr: "PDF karşılaştır",
    en: "Compare PDFs"
  },
  summary: {
    tr: "İki PDF'in metnindeki eklenen, silinen ve değişen yerleri gör",
    en: "See what was added, removed or changed between two PDFs' text"
  },
  keywords: {
    tr: [
      "pdf fark bul",
      "iki pdf karşılaştırma",
      "sözleşme karşılaştır"
    ],
    en: [
      "compare pdf",
      "pdf diff",
      "compare two pdf files"
    ]
  },
  howItWorks: {
    tr: "Eski ve yeni PDF'i seç; iki belgenin seçilebilir metni çıkarılır ve kelime, satır ya da karakter düzeyinde karşılaştırılır. Eklenenler yeşil, silinenler kırmızı işaretlenir; yan yana ya da tek sütunda görebilirsin. Sözleşme ve teklif sürümlerini kontrol etmek için.",
    en: "Pick the old and new PDF; the selectable text of both is extracted and compared by word, line or character. Additions show in green and deletions in red, side by side or inline. For checking versions of contracts and proposals."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
