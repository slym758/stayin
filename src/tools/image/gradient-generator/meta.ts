import { defineTool } from "@/core/define";

export default defineTool({
  id: "gradient-generator",
  category: "image",
  icon: "gradient",
  slug: {
    tr: "gradyan-olustur",
    en: "gradient-generator"
  },
  name: {
    tr: "Renk geçişi (gradyan) oluştur",
    en: "Gradient generator"
  },
  summary: {
    tr: "Doğrusal, dairesel ya da konik geçişli arka plan resmi ve CSS kodu üret",
    en: "Make linear, radial or conic gradient backgrounds plus the CSS"
  },
  keywords: {
    tr: [
      "gradyan oluştur",
      "renk geçişi",
      "arka plan resmi",
      "css gradient",
      "duvar kağıdı"
    ],
    en: [
      "gradient generator",
      "background generator",
      "css gradient",
      "gradient wallpaper"
    ]
  },
  howItWorks: {
    tr: "İki ile beş renk seç, geçiş türünü ve açısını ayarla; önizleme anında güncellenir. Hazır yumuşak paletlerden başlayabilirsin. Sonucu istediğin ölçüde (4K'ya kadar) PNG, JPG ya da WebP olarak indir ya da aynı geçişin CSS kodunu kopyalayıp sitende kullan. Sunum arka planları, sosyal medya görselleri ve duvar kâğıtları için.",
    en: "Pick two to five colours, set the type and angle; the preview updates instantly. Start from the soft presets if you like. Download at any size (up to 4K) as PNG, JPG or WebP, or copy the matching CSS for your site. For slide backgrounds, social images and wallpapers."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  chainable: false,
  featured: true
});
