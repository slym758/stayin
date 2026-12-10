import { defineTool } from "@/core/define";

export default defineTool({
  id: "proportion-calculator",
  category: "utilities",
  icon: "equal",
  slug: {
    tr: "oranti-hesapla",
    en: "proportion-calculator"
  },
  name: {
    tr: "Orantı (içler-dışlar) hesaplayıcı",
    en: "Proportion calculator"
  },
  summary: {
    tr: "A/B = C/X denkleminde X'i bul, doğru ve ters orantı",
    en: "Solve A/B = C/X, direct and inverse"
  },
  keywords: {
    tr: [
      "orantı",
      "içler dışlar çarpımı",
      "doğru orantı"
    ],
    en: [
      "proportion calculator",
      "rule of three",
      "solve for x"
    ]
  },
  howItWorks: {
    tr: "Doğru orantıda X = B × C / A (3 kalem 4 liraysa 15 kalem kaç lira?), ters orantıda X = A × B / C (3 işçi 4 günde bitirirse 15 işçi kaç günde?) hesaplanır.",
    en: "Direct proportion gives X = B × C / A (if 3 pens cost 4, what do 15 cost?), inverse gives X = A × B / C (if 3 workers take 4 days, how long do 15 take?)."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
