import { defineTool } from "@/core/define";

export default defineTool({
  id: "time-to-decimal",
  category: "utilities",
  icon: "eDecTime",
  slug: {
    tr: "saati-ondaliga-cevir",
    en: "time-to-decimal-hours"
  },
  name: {
    tr: "Saat → ondalık saat",
    en: "Time to decimal hours"
  },
  summary: {
    tr: "7:45'i 7,75 saate çevir; ücreti hesapla",
    en: "Turn 7:45 into 7.75 hours and work out pay"
  },
  keywords: {
    tr: [
      "saat dakika ondalık",
      "mesai saati hesaplama",
      "çalışma saati"
    ],
    en: [
      "time to decimal",
      "hours and minutes to decimal",
      "timesheet hours"
    ]
  },
  howItWorks: {
    tr: "Süreyi 7:45, 7s 45dk ya da 7,75 olarak yaz; ondalık saat, saat:dakika, toplam dakika ve saniye gösterilir. Saatlik ücret girersen kazanç da hesaplanır. Puantaj ve fatura için.",
    en: "Type a duration as 7:45, 7h 45m or 7.75 to get decimal hours, hours:minutes, total minutes and seconds. Add an hourly rate to see the pay. For timesheets and invoices."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
