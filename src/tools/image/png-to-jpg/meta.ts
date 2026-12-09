import { defineTool } from "@/core/define";

export default defineTool({
  id: "png-to-jpg",
  category: "image",
  icon: "convert",
  slug: {
    tr: "png-jpg-donustur",
    en: "png-to-jpg"
  },
  name: {
    tr: "PNG'den JPG'ye",
    en: "PNG to JPG"
  },
  summary: {
    tr: "PNG resimleri JPG biçimine çevir, tek tek ya da toplu",
    en: "Convert PNG images to JPG, one or many"
  },
  keywords: {
    tr: [
      "png jpg",
      "png to jpg",
      "png jpg çevir",
      "png dosyasını jpg yap"
    ],
    en: [
      "png to jpg",
      "convert png to jpg",
      "png jpg converter",
      "png 2 jpg"
    ]
  },
  howItWorks: {
    tr: "JPG fotoğraflar için çok daha küçük dosya üretir ve her yerde açılır; e-posta ekleri, formlar ve eski sistemler için idealdir. Saydam alanlar beyaza boyanır. Kalite %85–92 arasında gözle görülür bir kayıp olmadan dosyayı ciddi küçültür.",
    en: "JPG makes much smaller files for photos and opens everywhere, ideal for email attachments, forms and older systems. Transparent areas are painted white. Quality between 85–92% shrinks the file a lot with no visible loss."
  },
  io: {
    accepts: [
      "image/png"
    ],
    produces: [
      "image/jpeg"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
