import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-color-picker",
  category: "image",
  icon: "pipette",
  slug: {
    tr: "resimden-renk-sec",
    en: "image-color-picker"
  },
  name: {
    tr: "Resimden renk seç",
    en: "Image colour picker"
  },
  summary: {
    tr: "Resmin istediğin noktasına tıklayıp rengin kodunu al",
    en: "Click any point of an image to get its colour code"
  },
  keywords: {
    tr: [
      "renk seçici",
      "damlalık",
      "resimdeki rengi bul",
      "hex bul",
      "renk kodu"
    ],
    en: [
      "color picker from image",
      "eyedropper",
      "find color in image",
      "get hex code",
      "color code"
    ]
  },
  howItWorks: {
    tr: "Resmin üzerinde imleci gezdirdikçe altındaki renk canlı gösterilir; tıkladığın renkler bir listeye eklenir. Her renk HEX, RGB ve HSL olarak kopyalanabilir. Bir logodaki marka rengini ya da bir fotoğraftaki tonu tam olarak yakalamak için kullan.",
    en: "The colour under the pointer shows live as you move; colours you click are added to a list. Each copies as HEX, RGB and HSL. Use it to capture a logo's brand colour or a precise tone from a photo."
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
    produces: [],
    multiple: false
  },
  chainable: false
});
