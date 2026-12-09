import { defineTool } from "@/core/define";

export default defineTool({
  id: "pdf-to-images",
  category: "pdf",
  icon: "pdfimages",
  slug: { tr: "pdf-resme-donustur", en: "pdf-to-jpg" },
  name: { tr: "PDF'ten resme (JPG/PNG)", en: "PDF to JPG / PNG" },
  summary: { tr: "PDF sayfalarını yüksek çözünürlüklü resimlere çevir", en: "Turn PDF pages into high-resolution images" },
  keywords: { tr: ["pdf jpg", "pdf png", "pdf resim", "pdf sayfa görüntüsü", "pdf fotoğraf"], en: ["pdf to jpg", "pdf to png", "pdf to image", "convert pdf pages", "pdf screenshot"] },
  howItWorks: {
    tr: "Her sayfa tarayıcında, seçtiğin çözünürlükte (DPI) çizilir ve resim olarak kaydedilir. 150 DPI ekran ve paylaşım için, 300 DPI baskı için uygundur. Çok sayfalıysa hepsini tek ZIP olarak indirebilirsin.",
    en: "Each page is drawn in your browser at the resolution (DPI) you choose and saved as an image. 150 DPI suits screens and sharing, 300 DPI suits print. For many pages, download them all as one ZIP.",
  },
  io: { accepts: ["application/pdf"], produces: ["image/jpeg", "image/png"] },
  chainable: true,
  featured: true,
});
