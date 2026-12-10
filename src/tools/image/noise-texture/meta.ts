import { defineTool } from "@/core/define";

export default defineTool({
  id: "noise-texture",
  category: "image",
  icon: "noise",
  slug: {
    tr: "gren-dokusu-olustur",
    en: "noise-texture-generator"
  },
  name: {
    tr: "Gren ve doku oluştur",
    en: "Noise texture generator"
  },
  summary: {
    tr: "Tasarımlara analog his katan gren, karlanma ve kâğıt dokuları üret",
    en: "Make grain, static and paper textures for an analogue feel"
  },
  keywords: {
    tr: [
      "gren dokusu",
      "noise texture",
      "kağıt dokusu",
      "doku arka plan"
    ],
    en: [
      "noise texture",
      "grain texture",
      "paper texture",
      "film grain overlay"
    ]
  },
  howItWorks: {
    tr: "Üç doku var: ince film greni, televizyon karlanması ve hafif lifli kâğıt. Zemin rengini ve yoğunluğu ayarla; 'Saydam' seçeneği yalnızca gren katmanını üretir, böylece başka bir tasarımın üstüne bindirebilirsin. Kesintisiz karo ölçüleri ve Full HD hazır.",
    en: "Three textures: fine film grain, TV static and lightly fibred paper. Set the base colour and amount; 'Transparent' makes only the grain layer so you can overlay it on another design. Seamless tile sizes and Full HD presets are ready."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/jpeg",
      "image/webp"
    ]
  },
  chainable: false
});
