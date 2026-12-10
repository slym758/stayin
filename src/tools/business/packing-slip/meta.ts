import { defineTool } from "@/core/define";

export default defineTool({
  id: "packing-slip",
  category: "business",
  icon: "package",
  slug: {
    tr: "sevk-listesi",
    en: "packing-slip"
  },
  name: {
    tr: "Sevk / paket listesi",
    en: "Packing slip"
  },
  summary: {
    tr: "Kolinin içindekileri fiyatsız listeleyen sevk belgesi",
    en: "A price-free list of what's in the box"
  },
  keywords: {
    tr: [
      "paket listesi",
      "sevk listesi",
      "koli içeriği"
    ],
    en: [
      "packing slip",
      "packing list",
      "shipping list"
    ]
  },
  howItWorks: {
    tr: "Ürün kodlarını ve adetleri gir; fiyat göstermeden kolinin içeriği, kargo takip numarası ve koli sayısıyla bir sevk listesi hazırlanır. Teslim eden ve alan için imza alanları vardır. Resmî e-İrsaliye yerine geçmez. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter product codes and quantities for a packing list without prices, with tracking number and package count, plus signature lines for packer and recipient. It does not replace an official e-waybill. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
