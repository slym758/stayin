import { defineTool } from "@/core/define";

export default defineTool({
  id: "vat-calculator",
  category: "business",
  icon: "percent",
  slug: { tr: "kdv-hesapla", en: "vat-calculator" },
  name: { tr: "KDV hesapla", en: "VAT calculator" },
  summary: { tr: "Tutara KDV ekle ya da KDV dahil fiyattan KDV'yi ayır", en: "Add VAT to an amount or take it out of a price that includes it" },
  keywords: { tr: ["kdv dahil", "kdv hariç", "kdv ekle", "yüzde 20 kdv", "kdv çıkar", "matrah"], en: ["add vat", "remove vat", "sales tax", "price excluding vat", "gross net"] },
  howItWorks: {
    tr: "KDV hariç tutar × oran = KDV. KDV dahil fiyattan geri hesaplarken fiyat (1 + oran)'a bölünür. Türkiye'deki %1, %10 ve %20 oranları hazırdır; başka bir oranı da yazabilirsin.",
    en: "Net × rate = VAT. To work back from a price that includes VAT, the price is divided by (1 + rate). Common rates are one tap away, or type your own.",
  },
  io: { accepts: [], produces: [] },
  chainable: false,
});
