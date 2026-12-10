import { defineTool } from "@/core/define";

export default defineTool({
  id: "css-blob-generator",
  category: "design",
  icon: "dsBlob",
  slug: {
    tr: "css-blob-sekil",
    en: "css-blob-generator"
  },
  name: {
    tr: "CSS blob şekli",
    en: "CSS blob generator"
  },
  summary: {
    tr: "Organik, yuvarlak şekiller; istersen hareketli",
    en: "Organic rounded shapes, optionally animated"
  },
  keywords: {
    tr: [
      "blob şekil",
      "organik şekil css",
      "akışkan şekil"
    ],
    en: [
      "css blob",
      "organic shape",
      "blob generator"
    ]
  },
  howItWorks: {
    tr: "Her tıkta sekiz değerli border-radius ile yeni bir organik şekil üretilir; düzensizlik, boyut ve renk geçişini ayarla. Hareketli seçeneği iki şekil arasında yumuşakça dönüşen keyframes kodu verir.",
    en: "Every click makes a new organic shape from an eight-value border-radius; adjust irregularity, size and gradient. The animated option gives keyframes that morph smoothly between two shapes."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
