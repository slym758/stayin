import { defineTool } from "@/core/define";

export default defineTool({
  id: "remove-white-background",
  category: "image",
  icon: "eraser",
  slug: {
    tr: "beyaz-arka-plani-sil",
    en: "remove-white-background"
  },
  name: {
    tr: "Beyaz arka planı kaldır",
    en: "Remove white background"
  },
  summary: {
    tr: "Logo ve çizimlerdeki beyaz zemini tek tıkla saydam yap",
    en: "Make the white behind logos and drawings transparent in one click"
  },
  keywords: {
    tr: [
      "beyaz arka plan sil",
      "logo saydam",
      "beyazı kaldır",
      "png saydam yap"
    ],
    en: [
      "remove white background",
      "transparent logo",
      "white to transparent",
      "make png transparent"
    ]
  },
  howItWorks: {
    tr: "Beyaz ve beyaza çok yakın bütün pikseller saydam yapılır; kenarlar yumuşatılarak logonun çevresinde beyaz hale kalmaz. Logolar, çizimler, taranmış ikonlar ve beyaz zeminli ürün resimleri için hazır ayarlıdır; gerekirse toleransı ve 'yalnızca kenar' seçeneğini değiştirebilirsin. Sonuç saydam PNG'dir.",
    en: "White and near-white pixels become transparent, with softened edges so no white halo is left around a logo. Preset for logos, drawings, scanned icons and white-background product images; adjust tolerance and the 'edges only' option if needed. The result is a transparent PNG."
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
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
