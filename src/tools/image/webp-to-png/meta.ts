import { defineTool } from "@/core/define";

export default defineTool({
  id: "webp-to-png",
  category: "image",
  icon: "convert",
  slug: {
    tr: "webp-png-donustur",
    en: "webp-to-png"
  },
  name: {
    tr: "WebP'den PNG'ye",
    en: "WebP to PNG"
  },
  summary: {
    tr: "WebP resimleri PNG biçimine çevir, tek tek ya da toplu",
    en: "Convert WebP images to PNG, one or many"
  },
  keywords: {
    tr: [
      "webp png",
      "webp to png",
      "webp png çevir",
      "webp dosyasını png yap"
    ],
    en: [
      "webp to png",
      "convert webp to png",
      "webp png converter",
      "webp 2 png"
    ]
  },
  howItWorks: {
    tr: "Web'den kaydettiğin WebP görseli düzenleme programında açılmıyorsa PNG'ye çevir: kayıpsızdır ve saydamlığı korur. Logo ve ikonlar için en güvenli biçimdir.",
    en: "If a WebP you saved from the web won't open in your editor, convert it to PNG: it is lossless and keeps transparency. The safest format for logos and icons."
  },
  io: {
    accepts: [
      "image/webp"
    ],
    produces: [
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
