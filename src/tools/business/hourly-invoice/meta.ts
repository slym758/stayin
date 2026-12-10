import { defineTool } from "@/core/define";

export default defineTool({
  id: "hourly-invoice",
  category: "business",
  icon: "clock",
  slug: {
    tr: "saatlik-fatura",
    en: "timesheet-invoice"
  },
  name: {
    tr: "Saatlik hizmet faturası",
    en: "Timesheet invoice"
  },
  summary: {
    tr: "Çalışılan saat ve saat ücretinden fatura",
    en: "Bill by hours worked and hourly rate"
  },
  keywords: {
    tr: [
      "saatlik fatura",
      "serbest çalışan fatura",
      "mesai faturası"
    ],
    en: [
      "hourly invoice",
      "timesheet invoice",
      "freelance hours"
    ]
  },
  howItWorks: {
    tr: "Her iş için tarihi, açıklamayı, saati (1,5 gibi ondalıklı) ve saat ücretini gir; tutarlar, KDV ve yazıyla toplam hesaplanır. Serbest çalışanlar ve danışmanlar için. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter the date, description, hours (decimals like 1.5) and rate for each task; amounts, VAT and the total in words are calculated. Made for freelancers and consultants. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
