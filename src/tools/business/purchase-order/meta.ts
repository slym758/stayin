import { defineTool } from "@/core/define";

export default defineTool({
  id: "purchase-order",
  category: "business",
  icon: "shoppingCart",
  slug: {
    tr: "satin-alma-siparisi",
    en: "purchase-order"
  },
  name: {
    tr: "Satın alma siparişi",
    en: "Purchase order"
  },
  summary: {
    tr: "Tedarikçiye gönderilecek ürün kodlu sipariş formu",
    en: "Purchase orders with product codes for your vendors"
  },
  keywords: {
    tr: [
      "satın alma siparişi",
      "sipariş formu",
      "po şablonu"
    ],
    en: [
      "purchase order",
      "po template",
      "order form"
    ]
  },
  howItWorks: {
    tr: "Tedarikçiyi, ürün kodlarını, miktarları, fiyatları, teslim tarihi ve adresini gir; onaylayan imza alanıyla bir satın alma siparişi hazırlanır. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter the vendor, product codes, quantities, prices, delivery date and address to get a purchase order with an approval signature line. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
