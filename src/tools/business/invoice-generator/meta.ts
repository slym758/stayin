import { defineTool } from "@/core/define";

export default defineTool({
  id: "invoice-generator",
  category: "business",
  icon: "receipt",
  slug: { tr: "fatura-olustur", en: "invoice-generator" },
  name: { tr: "Fatura ve teklif oluştur", en: "Invoice and quote maker" },
  summary: { tr: "Kalemleri yaz, KDV'li toplamı gör, PDF olarak kaydet ya da yazdır", en: "List the items, see totals with VAT and save as PDF or print" },
  keywords: { tr: ["fatura yap", "proforma", "teklif hazırla", "serbest meslek", "fatura şablonu", "pdf fatura"], en: ["make invoice", "proforma", "quote template", "freelance invoice", "pdf invoice"] },
  howItWorks: {
    tr: "Fatura bu tarayıcıda hazırlanır ve taslak yalnızca bu cihazda saklanır. \"PDF kaydet / yazdır\" tarayıcının yazdırma penceresini açar; hedef olarak \"PDF olarak kaydet\"i seç. Resmî e-Fatura/e-Arşiv yerine geçmez; proforma ve teklifler için uygundur.",
    en: "The invoice is made in this browser and the draft is kept only on this device. \"Save PDF / print\" opens the browser's print dialog; choose \"Save as PDF\" as the destination. It does not replace an official e-invoice system.",
  },
  io: { accepts: [], produces: [] },
  chainable: false,
  featured: true,
});
