import { defineTool } from "@/core/define";

export default defineTool({
  id: "pdf-to-text",
  category: "pdf",
  icon: "pdfText",
  slug: {
    tr: "pdf-metne-cevir",
    en: "pdf-to-text"
  },
  name: {
    tr: "PDF'ten metin çıkar",
    en: "PDF to text"
  },
  summary: {
    tr: "PDF'teki bütün metni kopyala ya da .txt olarak indir",
    en: "Copy all text from a PDF or download it as .txt"
  },
  keywords: {
    tr: [
      "pdf metin kopyala",
      "pdf'i txt'ye çevir",
      "pdf yazıyı al"
    ],
    en: [
      "extract text from pdf",
      "pdf to txt",
      "copy pdf text"
    ]
  },
  howItWorks: {
    tr: "PDF'teki seçilebilir metin sayfa sayfa okunur; istersen sayfa ayraçlarıyla birlikte. Kelime ve karakter sayısı da gösterilir. Taranmış belgelerde metin katmanı olmadığından sonuç boş çıkar; bunlar için OCR gerekir.",
    en: "The selectable text of a PDF is read page by page, optionally with page markers, with word and character counts. Scanned documents have no text layer, so the result is empty; they need OCR."
  },
  io: {
    accepts: [
      "application/pdf"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
