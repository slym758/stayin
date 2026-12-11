import { defineTool } from "@/core/define";

export default defineTool({
  id: "vat-withholding",
  category: "business",
  icon: "bzTevkifat",
  slug: {
    tr: "kdv-tevkifat-hesaplama",
    en: "vat-withholding-calculator"
  },
  name: {
    tr: "KDV tevkifatı hesaplama",
    en: "VAT withholding calculator"
  },
  summary: {
    tr: "Tevkifatlı faturada tahsil edilecek tutar",
    en: "What to collect on a VAT-withholding invoice"
  },
  keywords: {
    tr: [
      "tevkifat hesaplama",
      "kdv tevkifatı",
      "5/10 tevkifat"
    ],
    en: [
      "vat withholding",
      "tevkifat calculator",
      "turkey vat withholding"
    ]
  },
  howItWorks: {
    tr: "KDV hariç tutarı, KDV oranını ve tevkifat oranını (2/10 – 10/10) seç; toplam KDV, alıcının tevkif edeceği KDV, satıcının beyan edeceği KDV ve faturada tahsil edilecek tutar hesaplanır.",
    en: "Enter the amount excluding VAT, the VAT rate and the withholding ratio (2/10 – 10/10) to get total VAT, the VAT the buyer withholds, the VAT the seller declares and the amount to collect."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
