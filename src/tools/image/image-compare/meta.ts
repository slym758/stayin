import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-compare",
  category: "image",
  icon: "compare",
  slug: {
    tr: "iki-resmi-karsilastir",
    en: "compare-images"
  },
  name: {
    tr: "İki resmi karşılaştır",
    en: "Compare two images"
  },
  summary: {
    tr: "İki resmi kaydırıcıyla, yan yana ya da fark haritasıyla karşılaştır",
    en: "Compare two images with a slider, side by side or a difference map"
  },
  keywords: {
    tr: [
      "resim karşılaştır",
      "fark bul",
      "iki resim arasındaki fark",
      "önce sonra"
    ],
    en: [
      "compare images",
      "image diff",
      "find differences",
      "before after slider"
    ]
  },
  howItWorks: {
    tr: "İki resim bırak ve üç görünümden birini seç: sürüklenebilir önce/sonra kaydırıcısı, yan yana görünüm ya da değişen piksellerin turuncu işaretlendiği fark haritası. Kaç yüzde pikselin farklı olduğu hesaplanır; hassasiyet ayarı, sıkıştırmadan kaynaklanan küçük farkları yok saymanı sağlar. Tasarım revizyonları, ekran görüntüsü testleri ve düzenleme kontrolleri için kullanışlıdır.",
    en: "Drop two images and choose a view: a draggable before/after slider, side by side, or a difference map with changed pixels in orange. The share of differing pixels is calculated; tolerance lets you ignore tiny compression differences. Handy for design revisions, screenshot tests and checking edits."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif"
    ],
    produces: [],
    multiple: true
  },
  chainable: false
});
