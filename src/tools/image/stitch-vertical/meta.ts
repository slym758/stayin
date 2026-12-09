import { defineTool } from "@/core/define";

export default defineTool({
  id: "stitch-vertical",
  category: "image",
  icon: "rows",
  slug: {
    tr: "ekran-goruntusu-alt-alta-birlestir",
    en: "stitch-screenshots-vertically"
  },
  name: {
    tr: "Ekran görüntülerini alt alta ekle",
    en: "Stitch screenshots vertically"
  },
  summary: {
    tr: "Sohbet ya da sayfa ekran görüntülerini tek uzun resimde birleştir",
    en: "Join chat or page screenshots into one long image"
  },
  keywords: {
    tr: [
      "ekran görüntüsü birleştir",
      "uzun ekran görüntüsü",
      "sohbet birleştir",
      "alt alta ekle"
    ],
    en: [
      "stitch screenshots",
      "long screenshot",
      "combine chat screenshots",
      "vertical stitch"
    ]
  },
  howItWorks: {
    tr: "Bir sohbetin ya da uzun bir sayfanın ardışık ekran görüntülerini sırayla bırak; hepsi aynı genişliğe getirilip alt alta tek resim olarak eklenir. Sırayı listeden değiştirebilirsin, istersen aralarına ince bir boşluk koyabilirsin. Kaydırmalı ekran görüntüsü alamayan telefonlar için pratik bir çözüm.",
    en: "Drop consecutive screenshots of a chat or a long page in order; all are brought to the same width and joined top to bottom into one image. Reorder from the list, and add a thin gap if you like. A practical fix for phones without scrolling screenshots."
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
