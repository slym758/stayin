import { defineTool } from "@/core/define";

export default defineTool({
  id: "depreciation-calculator",
  category: "business",
  icon: "bzDep",
  slug: {
    tr: "amortisman-hesapla",
    en: "depreciation-calculator"
  },
  name: {
    tr: "Amortisman hesaplayıcı",
    en: "Depreciation calculator"
  },
  summary: {
    tr: "Normal ve azalan bakiyeler yöntemiyle yıllık tablo",
    en: "Yearly schedule by straight-line or declining balance"
  },
  keywords: {
    tr: [
      "amortisman tablosu",
      "demirbaş amortismanı",
      "azalan bakiyeler"
    ],
    en: [
      "depreciation calculator",
      "straight line depreciation",
      "declining balance"
    ]
  },
  howItWorks: {
    tr: "Varlık bedelini, hurda değerini ve faydalı ömrü gir; normal (doğrusal) ya da azalan bakiyeler yöntemiyle her yılın amortismanı ve kalan defter değeri listelenir.",
    en: "Enter asset cost, salvage value and useful life to list each year's depreciation and remaining book value by straight-line or double declining balance."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
