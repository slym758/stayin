import { defineTool } from "@/core/define";

export default defineTool({
  id: "bates-pdf",
  category: "pdf",
  icon: "pdfBates",
  slug: {
    tr: "pdf-bates-numarasi",
    en: "bates-numbering"
  },
  name: {
    tr: "Bates numarası ekle",
    en: "Bates numbering"
  },
  summary: {
    tr: "Hukuki belgelere sıralı, ön ekli sayfa numarası bas",
    en: "Stamp sequential, prefixed page numbers on legal documents"
  },
  keywords: {
    tr: [
      "belge numaralandırma",
      "dava dosyası numara",
      "sayfa damgası"
    ],
    en: [
      "bates stamp",
      "legal page numbering",
      "document numbering"
    ]
  },
  howItWorks: {
    tr: "Ön ek, başlangıç numarası ve basamak sayısını seç (ör. DOC-000001). Birden çok PDF verirsen numara dosyadan dosyaya kesintisiz devam eder; çıktı dosyalarının adında numara aralığı yazar. Dava, denetim ve arşiv dosyaları için.",
    en: "Choose a prefix, start number and digit count (e.g. DOC-000001). With several PDFs numbering carries on from file to file, and each output name shows its number range. For legal, audit and archive files."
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
