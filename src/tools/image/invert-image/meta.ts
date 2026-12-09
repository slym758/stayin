import { defineTool } from "@/core/define";

export default defineTool({
  id: "invert-image",
  category: "image",
  icon: "sunmoon",
  slug: {
    tr: "renkleri-tersine-cevir",
    en: "invert-image-colors"
  },
  name: {
    tr: "Renkleri tersine çevir",
    en: "Invert colours"
  },
  summary: {
    tr: "Resmin negatifini al: siyah beyaz, mavi turuncu olur",
    en: "Make a negative: black turns white, blue turns orange"
  },
  keywords: {
    tr: [
      "negatif",
      "renk ters çevir",
      "ters renk",
      "film negatifi"
    ],
    en: [
      "negative",
      "invert colors",
      "inverse image",
      "film negative"
    ]
  },
  howItWorks: {
    tr: "Her kanal 255'ten çıkarılır, yani her renk renk çemberindeki karşıtına döner. Taranmış film negatiflerini pozitife çevirmek ya da karanlık bir ekran görüntüsünü yazıcı dostu yapmak için kullanışlıdır. Saydam alanlar saydam kalır.",
    en: "Each channel is subtracted from 255, so every colour flips to its opposite. Handy for turning scanned film negatives positive or making a dark screenshot printer-friendly. Transparent areas stay transparent."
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
