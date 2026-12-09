import { defineTool } from "@/core/define";

export default defineTool({
  id: "photo-filters",
  category: "image",
  icon: "aperture",
  slug: {
    tr: "fotograf-filtreleri",
    en: "photo-filters"
  },
  name: {
    tr: "Fotoğraf filtreleri",
    en: "Photo filters"
  },
  summary: {
    tr: "Noir, sıcak, mat, eski fotoğraf gibi hazır film görünümleri",
    en: "Ready-made film looks like Noir, Warm, Matte and Vintage"
  },
  keywords: {
    tr: [
      "fotoğraf filtresi",
      "instagram filtresi",
      "vintage efekt",
      "film efekti",
      "noir",
      "mat filtre"
    ],
    en: [
      "photo filter",
      "instagram filter",
      "vintage filter",
      "film look",
      "noir filter",
      "matte filter"
    ]
  },
  howItWorks: {
    tr: "Her görünüm; parlaklık, kontrast, doygunluk, sıcaklık ve soluklaştırma ayarlarının özenle seçilmiş bir karışımıdır, bazılarına vinyet ve film greni eklenir. Etki kaydırıcısıyla filtreyi yarıya indirip daha doğal bir sonuç alabilirsin. Önce/sonra karşılaştırmasıyla farkı anında görürsün; birden çok fotoğrafa aynı görünümü tek seferde uygulayabilirsin.",
    en: "Each look is a carefully tuned mix of brightness, contrast, saturation, warmth and fade, some with a vignette and film grain on top. Turn the intensity down for a subtler result. The before/after view shows the difference instantly, and you can apply the same look to many photos at once."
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
