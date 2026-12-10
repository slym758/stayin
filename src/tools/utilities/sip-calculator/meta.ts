import { defineTool } from "@/core/define";

export default defineTool({
  id: "sip-calculator",
  category: "utilities",
  icon: "piggyBank",
  slug: {
    tr: "duzenli-yatirim-hesapla",
    en: "sip-calculator"
  },
  name: {
    tr: "Düzenli yatırım (SIP) hesaplayıcı",
    en: "SIP calculator"
  },
  summary: {
    tr: "Her ay aynı tutarı yatırırsan ne birikir?",
    en: "What do monthly investments grow to?"
  },
  keywords: {
    tr: [
      "düzenli yatırım",
      "aylık birikim",
      "fon getirisi"
    ],
    en: [
      "sip calculator",
      "monthly investment",
      "systematic investment plan"
    ]
  },
  howItWorks: {
    tr: "Her ay yaptığın yatırım, beklenen yıllık getiriyle aylık bileşik olarak büyütülür. Gelirin arttıkça yatırımı artırmak için yıllık artış oranı girebilirsin. Sonuç bir tahmindir; gerçek getiriler dalgalanır.",
    en: "Each monthly investment grows at the expected annual return, compounded monthly. Add a yearly step-up to raise contributions as your income grows. The result is an estimate; real returns fluctuate."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
