import { defineTool } from "@/core/define";

export default defineTool({
  id: "green-screen-remover",
  category: "image",
  icon: "greenscreen",
  slug: {
    tr: "yesil-perde-kaldir",
    en: "green-screen-remover"
  },
  name: {
    tr: "Yeşil perdeyi kaldır",
    en: "Green screen remover"
  },
  summary: {
    tr: "Yeşil ya da mavi perde önünde çekilmiş fotoğrafın arka planını sil",
    en: "Remove the background of photos shot on a green or blue screen"
  },
  keywords: {
    tr: [
      "yeşil perde",
      "chroma key",
      "green screen",
      "arka plan sil yeşil"
    ],
    en: [
      "green screen remover",
      "chroma key",
      "remove green background",
      "blue screen"
    ]
  },
  howItWorks: {
    tr: "Perde renginin baskın olduğu pikseller saydam yapılır, kenarlar yumuşatılır ve konunun üzerine yansıyan yeşil ton (spill) temizlenir. Güç ne kadar perdenin silineceğini, kenar yumuşaklığı saç gibi ince ayrıntıların ne kadar korunacağını ayarlar. Birden çok kareyi aynı ayarla toplu işleyebilirsin.",
    en: "Pixels where the screen colour dominates become transparent, edges are softened and green spill on the subject is cleaned up. Strength sets how much of the screen is removed and edge softness how much fine detail like hair is kept. Batch several frames with the same settings."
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
