import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-validator",
  category: "data",
  icon: "alert",
  slug: {
    tr: "csv-dogrula",
    en: "csv-validator"
  },
  name: {
    tr: "CSV doğrulayıcı",
    en: "CSV validator"
  },
  summary: {
    tr: "Eksik/fazla hücreli satırları, tekrarlanan başlıkları ve tırnak hatalarını bul",
    en: "Find ragged rows, duplicate headers and quote errors"
  },
  keywords: {
    tr: [
      "csv kontrol",
      "csv hata",
      "csv doğrula"
    ],
    en: [
      "csv validator",
      "check csv",
      "csv errors"
    ]
  },
  howItWorks: {
    tr: "Ayırıcı bulunur; başlıktan farklı sayıda hücre içeren her satır, tekrarlanan ve boş başlıklar ile kapanmamış tırnaklar satır numaralarıyla listelenir. İçe aktarma hatalarını veritabanına yüklemeden önce yakalamak için.",
    en: "The delimiter is detected; every row whose cell count differs from the header, duplicate and empty headers and unclosed quotes are listed with row numbers. Catch import errors before loading into a database."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
