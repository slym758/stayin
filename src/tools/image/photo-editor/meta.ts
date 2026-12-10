import { defineTool } from "@/core/define";

export default defineTool({
  id: "photo-editor",
  category: "image",
  icon: "editor",
  slug: {
    tr: "fotograf-duzenle",
    en: "photo-editor"
  },
  name: {
    tr: "Fotoğraf düzenleyici",
    en: "Photo editor"
  },
  summary: {
    tr: "Parlaklık, kontrast, renk, filtre, kırpma ve döndürme tek yerde",
    en: "Brightness, contrast, colour, filters, crop and rotate in one place"
  },
  keywords: {
    tr: [
      "fotoğraf düzenle",
      "online fotoğraf editörü",
      "parlaklık ayarla",
      "fotoğraf filtresi",
      "resim düzenleme"
    ],
    en: [
      "photo editor",
      "online image editor",
      "adjust brightness",
      "edit photo online",
      "photo filters"
    ]
  },
  howItWorks: {
    tr: "Üç bölüm var. Ayarlar: parlaklık, kontrast, doygunluk, sıcaklık, renk tonu, soluklaştırma, netlik ve vinyet. Filtreler: on iki hazır film görünümü ve yoğunluğu. Kırp ve döndür: oranlı ya da serbest kırpma kutusu, 90° döndürme ve aynalama. Bütün düzenlemeler orijinal üzerinde sırasıyla uygulanır ve önce/sonra karşılaştırmasıyla görülür. Birden çok fotoğrafa aynı düzenlemeyi toplu uygulayabilirsin.",
    en: "Three sections. Adjust: brightness, contrast, saturation, warmth, tint, fade, sharpen and vignette. Filters: twelve film looks with intensity. Crop & rotate: a ratio-locked or free crop box, 90° rotation and flips. All edits apply to the original in order and show in a before/after comparison. Apply the same edit to several photos at once."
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
      "image/*"
    ],
    multiple: true
  },
  chainable: true,
  worker: true,
  featured: true
});
