import { defineTool } from "@/core/define";

export default defineTool({
  id: "sql-minifier",
  category: "developer",
  icon: "minimize",
  slug: {
    tr: "sql-kucult",
    en: "sql-minifier"
  },
  name: {
    tr: "SQL küçültücü",
    en: "SQL minifier"
  },
  summary: {
    tr: "SQL'i yorumlardan arındırıp tek satıra indir",
    en: "Collapse SQL onto one line without comments"
  },
  keywords: {
    tr: [
      "sql tek satır",
      "sql küçült",
      "sql sıkıştır"
    ],
    en: [
      "sql minifier",
      "minify sql",
      "sql one line"
    ]
  },
  howItWorks: {
    tr: "-- ve /* */ yorumları silinir, bütün boşluklar teke indirilir ve parantez, virgül, eşittir çevresindeki boşluklar atılır. Tırnak içindeki metinler ve tanımlayıcılar ('a  b', \"Sütun Adı\") birebir korunur. Sorguyu koda ya da tek satırlık bir yapılandırmaya gömmek için.",
    en: "-- and /* */ comments are removed, whitespace collapses to single spaces and spaces around brackets, commas and equals signs go. Strings and quoted identifiers ('a  b', \"Column Name\") are kept exactly. For embedding a query in code or a one-line config."
  },
  io: {
    accepts: [
      "application/sql",
      "text/plain"
    ],
    produces: [
      "application/sql"
    ]
  },
  chainable: true
});
