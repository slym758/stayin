import { defineTool } from "@/core/define";

export default defineTool({
  id: "laptop-mockup",
  category: "image",
  icon: "laptop",
  slug: {
    tr: "dizustu-mockup",
    en: "laptop-mockup"
  },
  name: {
    tr: "Dizüstü mockup",
    en: "Laptop mockup"
  },
  summary: {
    tr: "Ekran görüntüsünü dizüstü bilgisayar ekranına yerleştir",
    en: "Place a screenshot on a laptop screen"
  },
  keywords: {
    tr: [
      "laptop mockup",
      "dizüstü çerçeve",
      "web sitesi sunum"
    ],
    en: [
      "laptop mockup",
      "macbook style frame",
      "website presentation"
    ]
  },
  howItWorks: {
    tr: "Ekran görüntüsü kamera noktası olan bir ekran çerçevesine ve altına eğimli bir klavye gövdesine yerleştirilir. Marka içermeyen genel bir dizüstüdür; web sitesi ve SaaS tanıtımları için idealdir.",
    en: "The screenshot sits in a screen bezel with a camera dot, above a sloped keyboard base. It is a generic, unbranded laptop, ideal for website and SaaS promos."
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
