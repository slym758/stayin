import { defineTool } from "@/core/define";

export default defineTool({
  id: "tabs-spaces",
  category: "developer",
  icon: "dvTabs",
  slug: {
    tr: "sekme-bosluk-cevir",
    en: "tabs-to-spaces"
  },
  name: {
    tr: "Sekme ⇄ boşluk",
    en: "Tabs ⇄ spaces"
  },
  summary: {
    tr: "Sekmeleri boşluğa ya da girintiyi sekmeye çevir",
    en: "Turn tabs into spaces or indentation into tabs"
  },
  keywords: {
    tr: [
      "tab boşluk",
      "girinti dönüştür",
      "tab to space"
    ],
    en: [
      "tabs to spaces",
      "spaces to tabs",
      "convert indentation"
    ]
  },
  howItWorks: {
    tr: "Sekme genişliğini seç; sekmeler sütun hizası korunarak boşluğa çevrilir ya da satır başındaki boşluklar sekmeye dönüştürülür. Farklı editörlerden gelen kodun girintisini eşitlemek için.",
    en: "Pick a tab width; tabs become spaces with column alignment kept, or leading spaces become tabs. For evening out indentation in code from different editors."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown",
      "text/csv",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
