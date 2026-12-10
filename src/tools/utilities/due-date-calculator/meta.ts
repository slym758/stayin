import { defineTool } from "@/core/define";

export default defineTool({
  id: "due-date-calculator",
  category: "utilities",
  icon: "hDue",
  slug: {
    tr: "dogum-tarihi-hesapla",
    en: "due-date-calculator"
  },
  name: {
    tr: "Tahmini doğum tarihi hesaplama",
    en: "Pregnancy due date calculator"
  },
  summary: {
    tr: "Son adet tarihinden doğum tarihi ve gebelik haftası",
    en: "Due date and weeks pregnant from your last period"
  },
  keywords: {
    tr: [
      "doğum tarihi hesaplama",
      "gebelik haftası",
      "kaç haftalık hamileyim"
    ],
    en: [
      "due date calculator",
      "pregnancy weeks",
      "how many weeks pregnant"
    ]
  },
  howItWorks: {
    tr: "Son adet döneminin ilk gününü ve döngü uzunluğunu gir; Naegele kuralıyla tahmini doğum tarihi, bugünkü gebelik haftası ve trimesteri, tahmini döllenme tarihi ve doğuma kalan gün hesaplanır. Bilgiler cihazından çıkmaz.",
    en: "Enter the first day of your last period and cycle length; Naegele's rule gives the estimated due date, current week and trimester, estimated conception and days to go. Nothing leaves your device."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
