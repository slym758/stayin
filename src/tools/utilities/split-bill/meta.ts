import { defineTool } from "@/core/define";

export default defineTool({
  id: "split-bill",
  category: "utilities",
  icon: "users",
  slug: {
    tr: "hesap-bol",
    en: "split-bill-calculator"
  },
  name: {
    tr: "Hesap bölüştürücü",
    en: "Bill splitter"
  },
  summary: {
    tr: "Toplam hesabı kişilere eşit böl, yuvarla",
    en: "Split a bill evenly and round up"
  },
  keywords: {
    tr: [
      "hesap bölme",
      "adisyon",
      "kişi başı"
    ],
    en: [
      "split bill",
      "bill splitter",
      "split the check"
    ]
  },
  howItWorks: {
    tr: "Toplam hesaba isteğe bağlı servis eklenip kişi sayısına bölünür ve seçtiğin tutara (1, 5, 10) yukarı yuvarlanır; yuvarlamadan artan para da gösterilir, böylece kimse eksik ödemez.",
    en: "Optional service is added to the bill, which is divided by the number of people and rounded up to your step (1, 5, 10); the leftover from rounding is shown so nobody underpays."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
