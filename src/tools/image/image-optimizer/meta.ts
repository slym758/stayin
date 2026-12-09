import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-optimizer",
  category: "image",
  icon: "optimize",
  slug: {
    tr: "web-icin-resim-optimize-et",
    en: "image-optimizer"
  },
  name: {
    tr: "Web için resim optimize et",
    en: "Image optimizer for the web"
  },
  summary: {
    tr: "Tek tıkla web'e hazır: küçült, WebP'ye çevir, sıkıştır",
    en: "One click to web-ready: resize, convert to WebP, compress"
  },
  keywords: {
    tr: [
      "resim optimize",
      "web için küçült",
      "site hızı",
      "pagespeed resim",
      "webp optimize"
    ],
    en: [
      "image optimizer",
      "optimize for web",
      "pagespeed images",
      "webp optimizer",
      "reduce image size"
    ]
  },
  howItWorks: {
    tr: "Web sitelerini yavaşlatan şey çoğunlukla gereğinden büyük görsellerdir. Bu araç üç adımı birden yapar: en uzun kenarı 1920 piksele indirir (küçük resimleri büyütmez), WebP'ye çevirir ve %80 kalitede sıkıştırır. Sonuçta her dosyanın ne kadar küçüldüğünü görürsün; bir telefondan çekilmiş 5 MB'lık fotoğraf genelde 300 KB'ın altına iner.",
    en: "Oversized images are the most common reason websites are slow. This tool does three steps at once: it scales the longest side down to 1920 pixels (never enlarging small images), converts to WebP and compresses at 80% quality. You see how much each file shrank; a 5 MB phone photo usually ends up under 300 KB."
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
    produces: [
      "image/webp"
    ],
    multiple: true
  },
  chainable: true,
  worker: true,
  featured: true
});
