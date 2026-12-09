import { defineTool } from "@/core/define";

export default defineTool({
  id: "webp-to-jpg",
  category: "image",
  icon: "convert",
  slug: {
    tr: "webp-jpg-donustur",
    en: "webp-to-jpg"
  },
  name: {
    tr: "WebP'den JPG'ye",
    en: "WebP to JPG"
  },
  summary: {
    tr: "WebP resimleri JPG biçimine çevir, tek tek ya da toplu",
    en: "Convert WebP images to JPG, one or many"
  },
  keywords: {
    tr: [
      "webp jpg",
      "webp to jpg",
      "webp jpg çevir",
      "webp dosyasını jpg yap"
    ],
    en: [
      "webp to jpg",
      "convert webp to jpg",
      "webp jpg converter",
      "webp 2 jpg"
    ]
  },
  howItWorks: {
    tr: "Bazı programlar, eski telefonlar ve resmi başvuru formları WebP'yi hâlâ kabul etmez. JPG'ye çevirerek her yerde açılan bir dosya elde edersin. Saydam alanlar beyaz olur.",
    en: "Some apps, older phones and official forms still refuse WebP. Converting to JPG gives you a file that opens everywhere. Transparent areas become white."
  },
  io: {
    accepts: [
      "image/webp"
    ],
    produces: [
      "image/jpeg"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
