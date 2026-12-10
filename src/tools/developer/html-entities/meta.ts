import { defineTool } from "@/core/define";

export default defineTool({
  id: "html-entities",
  category: "developer",
  icon: "code",
  slug: {
    tr: "html-kodla",
    en: "html-encode"
  },
  name: {
    tr: "HTML kodla (entity)",
    en: "HTML encoder"
  },
  summary: {
    tr: "Metni HTML'de güvenle göstermek için &lt; &amp; gibi kodlara çevir",
    en: "Escape text as HTML entities like &lt; and &amp;"
  },
  keywords: {
    tr: [
      "html entity",
      "html kaçış",
      "html kodla"
    ],
    en: [
      "html encode",
      "html entities",
      "escape html"
    ]
  },
  howItWorks: {
    tr: "& < > \" ' karakterleri HTML karşılıklarına çevrilir; böylece metin sayfada kod olarak yorumlanmadan, olduğu gibi görünür. İstersen ASCII dışındaki bütün karakterler (ç, €, emoji) de sayısal kodlara (&#xE7;) çevrilir; eski sistemlere ve e-posta şablonlarına uygun olur.",
    en: "The characters & < > \" ' are turned into their HTML entities, so text shows as-is instead of being read as markup. Optionally every non-ASCII character (é, €, emoji) becomes a numeric code (&#xE9;), handy for old systems and email templates."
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
