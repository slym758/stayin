import { defineTool } from "@/core/define";

export default defineTool({
  id: "credit-note",
  category: "business",
  icon: "undo",
  slug: {
    tr: "iade-dekontu",
    en: "credit-note"
  },
  name: {
    tr: "İade / alacak dekontu",
    en: "Credit note"
  },
  summary: {
    tr: "İade ya da indirim için ilgili faturaya bağlı alacak belgesi",
    en: "A credit note against an invoice for refunds or discounts"
  },
  keywords: {
    tr: [
      "iade faturası",
      "alacak dekontu",
      "fiyat farkı"
    ],
    en: [
      "credit note",
      "credit memo",
      "refund invoice"
    ]
  },
  howItWorks: {
    tr: "İlgili fatura numarasını, iade nedenini ve iade edilen kalemleri gir; KDV'li alacak tutarı yazıyla birlikte hesaplanır. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter the original invoice number, the reason and the credited items; the credit total with VAT is calculated and written in words. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
