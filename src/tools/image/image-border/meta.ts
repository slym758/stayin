import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-border",
  category: "image",
  icon: "frame",
  slug: {
    tr: "resme-cerceve-ekle",
    en: "add-border-to-image"
  },
  name: {
    tr: "Resme çerçeve ekle",
    en: "Add a border"
  },
  summary: {
    tr: "Düz, polaroid ya da gölgeli paspartu çerçeve ekle",
    en: "Add a plain, polaroid or shadowed mat frame"
  },
  keywords: {
    tr: [
      "çerçeve ekle",
      "kenarlık ekle",
      "polaroid",
      "beyaz kenar",
      "paspartu"
    ],
    en: [
      "add border",
      "image frame",
      "polaroid frame",
      "white border",
      "photo mat"
    ]
  },
  howItWorks: {
    tr: "Üç stil var: her yanı eşit düz çerçeve, altı kalın polaroid ve resmin hafif gölgeyle yükseldiği paspartu. Kalınlık resmin kısa kenarına göre yüzde olarak ayarlanır, bu yüzden toplu işlemde her fotoğraf aynı oranda çerçevelenir. Çerçeve rengini ve resmin köşe yuvarlaklığını da seçebilirsin. Instagram'da kırpılmadan paylaşmak için beyaz kenar eklemek de bu araçla yapılır.",
    en: "Three styles: an even plain frame, a polaroid with a thick bottom, and a mat where the photo lifts off with a soft shadow. Thickness is a percentage of the shorter side, so in a batch every photo gets the same proportion. Pick the frame colour and the image's corner rounding too. It is also how you add white edges to post on Instagram without cropping."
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
