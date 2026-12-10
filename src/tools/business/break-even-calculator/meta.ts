import { defineTool } from "@/core/define";

export default defineTool({
  id: "break-even-calculator",
  category: "business",
  icon: "scale",
  slug: {
    tr: "basa-bas-noktasi",
    en: "break-even-calculator"
  },
  name: {
    tr: "Başa baş noktası hesaplayıcı",
    en: "Break-even calculator"
  },
  summary: {
    tr: "Giderleri karşılamak için kaç adet satman gerektiğini bul",
    en: "How many units you must sell to cover costs"
  },
  keywords: {
    tr: [
      "başa baş",
      "kar zarar noktası",
      "kaç satmalıyım"
    ],
    en: [
      "break even calculator",
      "break even point",
      "units to break even"
    ]
  },
  howItWorks: {
    tr: "Sabit giderler (kira, maaş), birim satış fiyatı ve birim değişken maliyetle başa baş adedi = sabit gider / (fiyat − değişken maliyet) hesaplanır. Bu adedin üzerindeki her satış kâr getirir; birim katkı payı ve oranı da gösterilir.",
    en: "With fixed costs (rent, salaries), price per unit and variable cost per unit, break-even units = fixed costs / (price − variable cost). Every sale above that makes a profit; the contribution per unit and its margin are shown."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
