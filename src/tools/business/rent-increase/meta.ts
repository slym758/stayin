import { defineTool } from "@/core/define";

export default defineTool({
  id: "rent-increase",
  category: "business",
  icon: "bzRent",
  slug: {
    tr: "kira-artis-hesaplama",
    en: "rent-increase-calculator"
  },
  name: {
    tr: "Kira artışı hesaplama",
    en: "Rent increase calculator"
  },
  summary: {
    tr: "Yeni kirayı ve yıllık ek ödemeyi bul",
    en: "Work out the new rent and the extra per year"
  },
  keywords: {
    tr: [
      "kira artış oranı",
      "yeni kira hesapla",
      "tüfe kira artışı"
    ],
    en: [
      "rent increase",
      "new rent calculator",
      "rent cpi increase"
    ]
  },
  howItWorks: {
    tr: "Mevcut kirayı ve artış oranını gir (konutta yasal sınır 12 aylık TÜFE ortalamasıdır); yeni aylık kira, aylık artış, yıllık ek ödeme ve yeni yıllık toplam hesaplanır.",
    en: "Enter the current rent and the increase rate; the new monthly rent, monthly increase, extra per year and new yearly total are calculated."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
