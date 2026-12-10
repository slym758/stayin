import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-duplicates",
  category: "data",
  icon: "copyx",
  slug: {
    tr: "csv-tekrar-satir",
    en: "csv-duplicate-rows"
  },
  name: {
    tr: "CSV tekrar eden satırları bul",
    en: "Duplicate row finder"
  },
  summary: {
    tr: "Aynı satırları say ya da kaldır",
    en: "Count and remove duplicate rows"
  },
  keywords: {
    tr: [
      "csv tekrar",
      "mükerrer kayıt",
      "duplicate satır"
    ],
    en: [
      "csv duplicates",
      "remove duplicate rows",
      "find duplicate rows"
    ]
  },
  howItWorks: {
    tr: "Başlık dışındaki satırlar karşılaştırılır; isteğe bağlı olarak boşluk ve büyük/küçük harf farkları yok sayılır. Ya ilk geçişler korunarak tekrarsız bir CSV üretilir ya da hangi satırların aynı olduğunu gösteren bir rapor verilir.",
    en: "Rows below the header are compared, optionally ignoring spaces and case. Either a CSV without duplicates (first occurrences kept) is produced or a report shows which rows match."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});
