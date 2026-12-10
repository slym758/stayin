import { defineTool } from "@/core/define";

export default defineTool({
  id: "px-to-rem",
  category: "developer",
  icon: "ruler",
  slug: {
    tr: "px-rem-cevirici",
    en: "px-to-rem"
  },
  name: {
    tr: "PX ⇄ REM dönüştürücü",
    en: "PX ⇄ REM converter"
  },
  summary: {
    tr: "Piksel ile rem arasında çevir, CSS'teki bütün px'leri tek seferde dönüştür",
    en: "Convert px and rem, or every px in a stylesheet at once"
  },
  keywords: {
    tr: [
      "px rem",
      "rem hesapla",
      "css birim"
    ],
    en: [
      "px to rem",
      "rem to px",
      "css units"
    ]
  },
  howItWorks: {
    tr: "rem, kök yazı boyutuna (çoğunlukla 16px) göre ölçeklenir; kullanıcı tarayıcıda yazıyı büyüttüğünde tasarımın da büyümesini sağlar. Kök boyutu değiştirip iki yönlü çevirebilir, hızlı tablodan kopyalayabilir ya da bir CSS bloğundaki bütün px değerlerini rem'e çevirebilirsin (1px kenarlıklar istersen korunur).",
    en: "rem scales with the root font size (usually 16px), so your layout grows when users enlarge text. Set the root size and convert either way, copy from the quick table, or convert every px value in a block of CSS (1px borders can be kept)."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
