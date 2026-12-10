import { defineTool } from "@/core/define";

export default defineTool({
  id: "proforma-invoice",
  category: "business",
  icon: "fileText",
  slug: {
    tr: "proforma-fatura",
    en: "proforma-invoice"
  },
  name: {
    tr: "Proforma fatura",
    en: "Proforma invoice"
  },
  summary: {
    tr: "İhracat ve ön ödeme için ürün kodlu proforma fatura",
    en: "Proforma invoices with product codes, for prepayment and export"
  },
  keywords: {
    tr: [
      "proforma fatura",
      "proforma örneği",
      "ön fatura"
    ],
    en: [
      "proforma invoice",
      "proforma template",
      "pro forma"
    ]
  },
  howItWorks: {
    tr: "Proforma, satış gerçekleşmeden önce alıcıya fiyat, miktar ve koşulları bildiren ön faturadır; avans istemek ya da ithalat işlemleri için kullanılır. Ürün kodu, geçerlilik tarihi ve teslim şekli alanları vardır. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "A proforma is a preliminary invoice that sets out prices, quantities and terms before the sale, used to request prepayment or for import paperwork. It has product codes, a validity date and delivery terms. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
