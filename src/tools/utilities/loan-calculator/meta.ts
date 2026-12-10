import { defineTool } from "@/core/define";

export default defineTool({
  id: "loan-calculator",
  category: "utilities",
  icon: "banknote",
  slug: {
    tr: "kredi-hesapla",
    en: "loan-calculator"
  },
  name: {
    tr: "Kredi hesaplayıcı",
    en: "Loan calculator"
  },
  summary: {
    tr: "Aylık taksit, toplam geri ödeme ve ödeme planı",
    en: "Monthly payment, total repaid and repayment schedule"
  },
  keywords: {
    tr: [
      "kredi hesaplama",
      "ihtiyaç kredisi",
      "taksit hesapla"
    ],
    en: [
      "loan calculator",
      "emi calculator",
      "monthly payment"
    ]
  },
  howItWorks: {
    tr: "Tutar, aylık faiz ve vadeyi gir; eşit taksitli kredinin aylık ödemesi, toplam faizi ve her ayın anapara-faiz dağılımını gösteren ödeme planı hesaplanır. Türkiye'deki tüketici kredilerinde faize eklenen KKDF ve BSMV vergileri hesaba katılır; başka ülkeler için vergi oranını 0 yap.",
    en: "Enter the amount, monthly rate and term to get the fixed monthly payment, total interest and a schedule splitting each payment into principal and interest. Taxes charged on interest can be included; set the tax to 0 if your country has none."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
