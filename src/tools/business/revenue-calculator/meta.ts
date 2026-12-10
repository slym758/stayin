import { defineTool } from "@/core/define";

export default defineTool({
  id: "revenue-calculator",
  category: "business",
  icon: "receipt",
  slug: {
    tr: "ciro-hesapla",
    en: "revenue-calculator"
  },
  name: {
    tr: "Ciro hesaplayıcı",
    en: "Revenue calculator"
  },
  summary: {
    tr: "Adet, fiyat, indirim ve iadeyle brüt ve net geliri hesapla",
    en: "Gross and net revenue from units, price, discounts and returns"
  },
  keywords: {
    tr: [
      "ciro hesaplama",
      "gelir hesapla",
      "satış geliri"
    ],
    en: [
      "revenue calculator",
      "sales revenue",
      "net revenue"
    ]
  },
  howItWorks: {
    tr: "Satılan adet ile birim fiyat brüt ciroyu verir; ortalama indirim ve iade oranı düşülerek net gelir ve kaybedilen tutar hesaplanır.",
    en: "Units sold times price gives gross revenue; the average discount and return rate are deducted for net revenue and the amount lost."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
