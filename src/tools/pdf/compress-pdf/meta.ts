import { defineTool } from "@/core/define";

export default defineTool({
  id: "compress-pdf",
  category: "pdf",
  icon: "pdfdown",
  slug: { tr: "pdf-sikistir", en: "compress-pdf" },
  name: { tr: "PDF sıkıştır", en: "Compress PDF" },
  summary: { tr: "E-posta ve başvuru sınırlarına sığması için PDF boyutunu küçült", en: "Shrink a PDF to fit email and upload limits" },
  keywords: { tr: ["pdf küçült", "pdf boyut düşür", "pdf mb azalt", "e-devlet pdf boyutu", "taranmış pdf küçült"], en: ["reduce pdf size", "shrink pdf", "make pdf smaller", "pdf under 1mb", "compress scanned pdf"] },
  howItWorks: {
    tr: "Kayıpsız mod belgenin iç yapısını yeniden düzenler; metin ve kalite aynen kalır, kazanç genelde küçüktür. Güçlü mod her sayfayı seçtiğin çözünürlükte resme çevirir: taranmış belgelerde boyutu çok düşürür ama metin artık seçilemez.",
    en: "Lossless mode repacks the document's structure; text and quality stay the same, and the saving is usually small. Strong mode turns each page into an image at the resolution you choose: great for scanned documents, but text is no longer selectable.",
  },
  io: { accepts: ["application/pdf"], produces: ["application/pdf"], multiple: true },
  chainable: true,
  featured: true,
});
