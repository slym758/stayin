import { defineTool } from "@/core/define";

export default defineTool({
  id: "clamp-generator",
  category: "design",
  icon: "dsClamp",
  slug: {
    tr: "css-clamp-akiskan-boyut",
    en: "css-clamp-generator"
  },
  name: {
    tr: "Akışkan boyut (clamp) hesapla",
    en: "Fluid size clamp() generator"
  },
  summary: {
    tr: "Ekran genişliğine göre büyüyen yazı ve boşluklar",
    en: "Type and spacing that scale with the screen width"
  },
  keywords: {
    tr: [
      "akışkan tipografi",
      "responsive font size",
      "clamp css"
    ],
    en: [
      "css clamp generator",
      "fluid typography",
      "responsive font size"
    ]
  },
  howItWorks: {
    tr: "En küçük ve en büyük değeri, bunların geçerli olacağı ekran genişliklerini gir; arada doğrusal büyüyen clamp() ifadesi rem ya da px olarak hesaplanır. Önizleme genişliğini kaydırarak hangi ekranda kaç piksel olacağını gör.",
    en: "Enter the smallest and largest values and the screen widths where they apply; a clamp() that grows linearly in between is calculated in rem or px. Slide the preview width to see the size at any screen."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
