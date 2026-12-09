import { defineTool } from "@/core/define";

export default defineTool({
  id: "images-to-pdf",
  category: "pdf",
  icon: "fileimage",
  slug: { tr: "resimden-pdf", en: "images-to-pdf" },
  name: { tr: "Resimden PDF", en: "Images to PDF" },
  summary: { tr: "JPG ve PNG resimlerini tek bir PDF'e dönüştür", en: "Turn JPG and PNG images into a single PDF" },
  keywords: { tr: ["jpg pdf", "png pdf", "fotoğraf pdf", "resim pdf yap", "taranmış belge"], en: ["jpg to pdf", "png to pdf", "photo to pdf", "scan to pdf"] },
  howItWorks: {
    tr: "Her resim kendi sayfasına yerleştirilir. Sayfa boyutu resme uyar ya da A4 seçersen resim kenar boşluğuyla A4'e sığdırılır. JPG'ler yeniden sıkıştırılmadan gömülür.",
    en: "Each image goes on its own page. Pages match each image, or with A4 the image is fitted onto an A4 page with a margin. JPGs are embedded without being re-compressed.",
  },
  io: { accepts: ["image/jpeg", "image/png", "image/webp"], produces: ["application/pdf"], multiple: true },
  chainable: true,
  featured: true,
});
