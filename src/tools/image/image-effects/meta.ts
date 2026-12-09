import { defineTool } from "@/core/define";

export default defineTool({
  id: "image-effects",
  category: "image",
  icon: "wand",
  slug: {
    tr: "resim-efektleri",
    en: "image-effects"
  },
  name: {
    tr: "Resim efektleri",
    en: "Image effects"
  },
  summary: {
    tr: "21 efekt tek yerde: çift ton, yarım ton, karakalem, kabartma, glitch ve fazlası",
    en: "21 effects in one place: duotone, halftone, sketch, emboss, glitch and more"
  },
  keywords: {
    tr: [
      "resim efekti",
      "fotoğraf efekti",
      "glitch efekti",
      "yarım ton",
      "karakalem efekti",
      "pop art"
    ],
    en: [
      "image effects",
      "photo effects",
      "glitch effect",
      "halftone",
      "sketch effect",
      "pop art"
    ]
  },
  howItWorks: {
    tr: "Bir efekt seç, kaydırıcılarla ayarla; sonuç her değişiklikte yeniden çizilir. Efektler doğrudan pikseller üzerinde, tarayıcının arka plan iş parçacığında hesaplanır; büyük fotoğraflarda bile sayfa donmaz. Sonucu indirebilir ya da başka bir araca, örneğin sıkıştırmaya gönderebilirsin.",
    en: "Pick an effect and tune it with the sliders; the result is redrawn after every change. Effects are computed directly on the pixels in a background thread, so even large photos never freeze the page. Download the result or send it on to another tool, such as the compressor."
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
