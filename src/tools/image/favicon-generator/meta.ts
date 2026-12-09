import { defineTool } from "@/core/define";

export default defineTool({
  id: "favicon-generator",
  category: "image",
  icon: "globe",
  slug: {
    tr: "favicon-olustur",
    en: "favicon-generator"
  },
  name: {
    tr: "Favicon oluştur",
    en: "Favicon generator"
  },
  summary: {
    tr: "Tek logodan sitenin bütün favicon dosyaları ve HTML kodu",
    en: "Every favicon file your site needs, plus the HTML, from one logo"
  },
  keywords: {
    tr: [
      "favicon oluştur",
      "site ikonu",
      "favicon.ico",
      "apple touch icon",
      "webmanifest"
    ],
    en: [
      "favicon generator",
      "site icon",
      "favicon.ico",
      "apple touch icon",
      "web manifest"
    ]
  },
  howItWorks: {
    tr: "Logonu bırak; favicon.ico (16/32/48), 16 ve 32 piksel PNG'ler, Apple cihazlar için 180 piksellik ikon, Android ve PWA için 192/512 piksellik ikonlar ve site.webmanifest üretilir. favicon-head.html dosyasındaki satırları sitenin <head> bölümüne yapıştırman yeterli. Apple ikonu saydamlığı desteklemediği için orada seçtiğin arka plan rengi kullanılır. İç boşluk, logonun küçük boyutlarda kenarlara yapışmasını önler.",
    en: "Drop your logo and get favicon.ico (16/32/48), 16 and 32 px PNGs, a 180 px icon for Apple devices, 192/512 px icons for Android and PWAs, and site.webmanifest. Paste the lines from favicon-head.html into your site's <head>. Apple's icon doesn't support transparency, so your background colour is used there. Padding keeps the logo off the edges at small sizes."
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
      "image/png",
      "image/x-icon"
    ],
    multiple: false
  },
  chainable: true,
  worker: true,
  featured: true
});
