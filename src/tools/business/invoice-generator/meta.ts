import { defineTool } from "@/core/define";

export default defineTool({
  id: "invoice-generator",
  category: "business",
  icon: "receipt",
  slug: {
    tr: "fatura-olustur",
    en: "invoice-generator"
  },
  name: {
    tr: "Fatura oluştur",
    en: "Invoice generator"
  },
  summary: {
    tr: "Kalemleri yaz, KDV'li toplamı ve yazıyla tutarı gör, PDF kaydet",
    en: "List items, see VAT totals and the amount in words, save as PDF"
  },
  keywords: {
    tr: [
      "fatura yap",
      "fatura şablonu",
      "pdf fatura"
    ],
    en: [
      "invoice generator",
      "free invoice template",
      "pdf invoice"
    ]
  },
  howItWorks: {
    tr: "Kalemleri, miktarı, birim fiyatı ve KDV oranını gir; KDV oranlara göre gruplanır ve toplam 'Yalnız …' biçiminde yazıyla da yazılır. Logo ekleyebilirsin. Resmî e-Fatura/e-Arşiv yerine geçmez. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter items, quantities, prices and VAT rates; VAT is grouped by rate and the total is also written in words. You can add a logo. It does not replace an official e-invoice system. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
