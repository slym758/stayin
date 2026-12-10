import { defineTool } from "@/core/define";

export default defineTool({
  id: "salary-calculator",
  category: "business",
  icon: "wallet",
  slug: {
    tr: "maas-donustur",
    en: "salary-converter"
  },
  name: {
    tr: "Maaş dönüştürücü",
    en: "Salary converter"
  },
  summary: {
    tr: "Saatlik, günlük, haftalık, aylık ve yıllık ücret arasında çevir",
    en: "Convert pay between hourly, daily, weekly, monthly and yearly"
  },
  keywords: {
    tr: [
      "saatlik ücret",
      "yıllık maaş",
      "maaş hesapla"
    ],
    en: [
      "salary converter",
      "hourly to salary",
      "annual salary"
    ]
  },
  howItWorks: {
    tr: "Bir dönemdeki ücreti gir; günlük çalışma saati ve haftalık iş gününe göre diğer bütün dönemlere çevrilir. İş tekliflerini ya da saatlik ücretle maaşı karşılaştırmak için. Brüt tutarlar üzerinde çalışır; vergi ve kesintiler dahil değildir.",
    en: "Enter pay for one period and it is converted to all others using hours per day and days per week. Handy for comparing job offers or hourly work with a salary. Works on gross amounts; taxes are not included."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
