import { defineTool } from "@/core/define";

export default defineTool({
  id: "receipt-generator",
  category: "business",
  icon: "receiptText",
  slug: {
    tr: "makbuz-olustur",
    en: "receipt-generator"
  },
  name: {
    tr: "Tahsilat makbuzu oluştur",
    en: "Receipt generator"
  },
  summary: {
    tr: "Ödemeyi aldığını belgeleyen, yazıyla tutarlı imzalı makbuz",
    en: "A signed receipt for a payment, with the amount in words"
  },
  keywords: {
    tr: [
      "tahsilat makbuzu",
      "makbuz örneği",
      "kira makbuzu"
    ],
    en: [
      "receipt generator",
      "payment receipt",
      "rent receipt"
    ]
  },
  howItWorks: {
    tr: "Ödeyen, tutar, ödeme yöntemi ve açıklamayı gir; tutar 'Yalnız …' biçiminde yazıyla da yazılır ve tahsil edenin imza alanı eklenir. Kira, kapora ya da elden ödemeler için uygundur. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter the payer, amount, payment method and description; the amount is written out in words and a signature line is added. Good for rent, deposits or cash payments. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
