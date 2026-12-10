import { defineTool } from "@/core/define";

export default defineTool({
  id: "sql-in-clause",
  category: "developer",
  icon: "database",
  slug: {
    tr: "sql-in-olustur",
    en: "sql-in-clause-generator"
  },
  name: {
    tr: "SQL IN listesi oluştur",
    en: "SQL IN clause generator"
  },
  summary: {
    tr: "Bir değer listesini IN (…) ifadesine çevir",
    en: "Turn a list of values into IN (…)"
  },
  keywords: {
    tr: [
      "sql in",
      "in listesi",
      "sql sorgu listesi"
    ],
    en: [
      "sql in clause",
      "list to sql",
      "in list generator"
    ]
  },
  howItWorks: {
    tr: "Satır, virgül ya da sekmeyle ayrılmış değerler tek bir IN (…) ifadesine dönüştürülür. Sayılar tırnaksız, metinler tek tırnaklı bırakılır ve içlerindeki tırnaklar SQL'e uygun kaçışlanır; tekrarlar çıkarılabilir. Hesap tablosundan kopyaladığın ID listesini sorguya koymak için.",
    en: "Values separated by lines, commas or tabs become one IN (…) clause. Numbers stay unquoted, text gets single quotes with inner quotes escaped for SQL, and duplicates can be removed. For dropping a list of IDs copied from a spreadsheet into a query."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
