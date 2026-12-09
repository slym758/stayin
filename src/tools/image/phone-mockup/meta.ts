import { defineTool } from "@/core/define";

export default defineTool({
  id: "phone-mockup",
  category: "image",
  icon: "phone",
  slug: {
    tr: "telefon-mockup",
    en: "phone-mockup"
  },
  name: {
    tr: "Telefon mockup",
    en: "Phone mockup"
  },
  summary: {
    tr: "Mobil ekran görüntüsünü telefon çerçevesine yerleştir",
    en: "Place a mobile screenshot in a phone frame"
  },
  keywords: {
    tr: [
      "telefon mockup",
      "iphone çerçeve",
      "mobil uygulama görseli"
    ],
    en: [
      "phone mockup",
      "iphone frame",
      "mobile app screenshot"
    ]
  },
  howItWorks: {
    tr: "Telefon ekran görüntüsü yuvarlak köşeli ince bir çerçeve ve üstte bir kamera adacığıyla sarılır. Çerçeve marka içermeyen genel bir telefondur; uygulama tanıtımları, mağaza görselleri ve sosyal medya için uygundur.",
    en: "A phone screenshot is wrapped in a slim rounded frame with a camera island at the top. The frame is a generic, unbranded phone, suited to app promos, store images and social media."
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
