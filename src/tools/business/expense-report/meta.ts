import { defineTool } from "@/core/define";

export default defineTool({
  id: "expense-report",
  category: "business",
  icon: "wallet",
  slug: {
    tr: "masraf-raporu",
    en: "expense-report"
  },
  name: {
    tr: "Masraf raporu",
    en: "Expense report"
  },
  summary: {
    tr: "Tarih ve kategorili, KDV'li harcama raporu",
    en: "Itemized expenses with dates, categories and VAT"
  },
  keywords: {
    tr: [
      "masraf formu",
      "harcama raporu",
      "masraf beyanı"
    ],
    en: [
      "expense report",
      "expense form",
      "reimbursement form"
    ]
  },
  howItWorks: {
    tr: "Her harcamayı tarih, kategori, açıklama ve tutarıyla gir; KDV'li toplam hesaplanır. Çalışan ve onaylayan yönetici için imza alanları vardır. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter each expense with a date, category, description and amount; the total with VAT is calculated. There are signature lines for the employee and approving manager. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
