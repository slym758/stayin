import { defineTool } from "@/core/define";

export default defineTool({
  id: "jpg-to-webp",
  category: "image",
  icon: "convert",
  slug: {
    tr: "jpg-webp-donustur",
    en: "jpg-to-webp"
  },
  name: {
    tr: "JPG'den WebP'ye",
    en: "JPG to WebP"
  },
  summary: {
    tr: "JPG resimleri WebP biçimine çevir, tek tek ya da toplu",
    en: "Convert JPG images to WebP, one or many"
  },
  keywords: {
    tr: [
      "jpg webp",
      "jpg to webp",
      "jpg webp çevir",
      "jpg dosyasını webp yap"
    ],
    en: [
      "jpg to webp",
      "convert jpg to webp",
      "jpg webp converter",
      "jpg 2 webp"
    ]
  },
  howItWorks: {
    tr: "WebP aynı görsel kalitede JPG'den genellikle %25–35 daha küçüktür; web sitelerinin hızını doğrudan artırır. Bütün modern tarayıcılar destekler. Sonuçta önce/sonra boyutlarını görürsün.",
    en: "WebP is usually 25–35% smaller than JPG at the same visual quality, which speeds up websites directly. Every modern browser supports it. You see the before and after sizes in the result."
  },
  io: {
    accepts: [
      "image/jpeg"
    ],
    produces: [
      "image/webp"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
