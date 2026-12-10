import { defineTool } from "@/core/define";

export default defineTool({
  id: "signature-extractor",
  category: "image",
  icon: "signature",
  slug: {
    tr: "imza-cikar",
    en: "signature-extractor"
  },
  name: {
    tr: "Fotoğraftan imza çıkar",
    en: "Signature extractor"
  },
  summary: {
    tr: "Kâğıda attığın imzayı saydam, temiz bir PNG'ye çevir",
    en: "Turn a signature on paper into a clean transparent PNG"
  },
  keywords: {
    tr: [
      "imza çıkar",
      "imzayı saydam yap",
      "dijital imza resmi",
      "imza png",
      "imza tarama"
    ],
    en: [
      "signature extractor",
      "transparent signature",
      "signature png",
      "digitize signature"
    ]
  },
  howItWorks: {
    tr: "Beyaz kâğıda attığın imzanın fotoğrafını bırak; kâğıt kaldırılır, mürekkep seçtiğin renge (siyah, mavi, lacivert ya da özel) boyanır ve imza çevresinden kırpılır. Sonuç, PDF'lere ve belgelere yapıştırabileceğin saydam bir PNG'dir. İmzan hiçbir sunucuya gitmez; bu tür bir görselin dışarıda kalmaması için önemlidir.",
    en: "Drop a photo of your signature on white paper; the paper is removed, the ink is painted the colour you choose (black, blue, navy or custom) and the signature is cropped tight. The result is a transparent PNG to place on PDFs and documents. Your signature never goes to a server, which matters for an image like this."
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
      "image/png"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
