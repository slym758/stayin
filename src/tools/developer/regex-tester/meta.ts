import { defineTool } from "@/core/define";

export default defineTool({
  id: "regex-tester",
  category: "developer",
  icon: "regex",
  slug: {
    tr: "regex-test",
    en: "regex-tester"
  },
  name: {
    tr: "Regex test aracı",
    en: "Regex tester"
  },
  summary: {
    tr: "Düzenli ifadeyi canlı dene: renkli eşleşmeler, gruplar ve değiştirme",
    en: "Try regular expressions live: highlighted matches, groups and replace"
  },
  keywords: {
    tr: [
      "regex test",
      "düzenli ifade",
      "regex dene"
    ],
    en: [
      "regex tester",
      "regular expression",
      "regex online"
    ]
  },
  howItWorks: {
    tr: "Yazdığın her harfte ifade tarayıcının JavaScript motoruyla yeniden çalıştırılır: eşleşmeler metin üzerinde renklendirilir, her eşleşmenin konumu ve numaralı/adlı yakalama grupları tabloda gösterilir. g, i, m, s, u, y bayrakları açılıp kapatılabilir; değiştirme önizlemesinde $1 ve $<ad> kullanılabilir. Hatalı ifadede motorun hata mesajı gösterilir.",
    en: "With every keystroke the pattern runs again in the browser's JavaScript engine: matches are highlighted in the text and each match's index and numbered/named capture groups are shown in a table. Toggle the g, i, m, s, u and y flags; the replace preview understands $1 and $<name>. Invalid patterns show the engine's error."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false,
  featured: true
});
