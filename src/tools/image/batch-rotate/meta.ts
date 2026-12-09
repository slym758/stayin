import { defineTool } from "@/core/define";

export default defineTool({
  id: "batch-rotate",
  category: "image",
  icon: "rotate",
  slug: {
    tr: "toplu-resim-dondur",
    en: "batch-rotate-images"
  },
  name: {
    tr: "Toplu resim döndür",
    en: "Batch rotate images"
  },
  summary: {
    tr: "Birçok resmi aynı anda döndür ya da aynala",
    en: "Rotate or flip many images at once"
  },
  keywords: {
    tr: [
      "toplu döndür",
      "çoklu resim döndürme",
      "yan çıkmış fotoğraflar"
    ],
    en: [
      "batch rotate",
      "bulk rotate images",
      "rotate many photos"
    ]
  },
  howItWorks: {
    tr: "Yan ya da ters çekilmiş bir seri fotoğrafı tek seferde düzelt. 90°, 180° ya da 270° döndürme ve yatay/dikey aynalama birlikte uygulanabilir. JPG ve WebP aynı biçimde kalır, diğerleri PNG olur.",
    en: "Fix a series of photos taken sideways or upside down in one go. Rotate by 90°, 180° or 270° and mirror horizontally or vertically together. JPG and WebP keep their format; others become PNG."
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
  worker: true
});
