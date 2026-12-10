import { defineTool } from "@/core/define";

export default defineTool({
  id: "mortgage-calculator",
  category: "utilities",
  icon: "home",
  slug: {
    tr: "konut-kredisi-hesapla",
    en: "mortgage-calculator"
  },
  name: {
    tr: "Konut kredisi hesaplayıcı",
    en: "Mortgage calculator"
  },
  summary: {
    tr: "Ev fiyatı, peşinat ve vadeye göre aylık taksit",
    en: "Monthly payment from home price, down payment and term"
  },
  keywords: {
    tr: [
      "konut kredisi",
      "ev kredisi",
      "mortgage"
    ],
    en: [
      "mortgage calculator",
      "home loan",
      "house payment"
    ]
  },
  howItWorks: {
    tr: "Ev fiyatından peşinat düşülerek kredi tutarı bulunur; yıllık faiz ve yıl cinsinden vadeyle aylık taksit, toplam faiz ve evin toplam maliyeti hesaplanır. Ödeme planı tablosu yıl sonlarındaki kalan borcu gösterir.",
    en: "The down payment is taken off the price to get the loan; with the annual rate and term in years you get the monthly payment, total interest and the home's total cost. The schedule shows the balance remaining at each year end."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
