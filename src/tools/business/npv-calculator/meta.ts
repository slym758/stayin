import { defineTool } from "@/core/define";

export default defineTool({
  id: "npv-calculator",
  category: "business",
  icon: "bzNpv",
  slug: {
    tr: "net-bugunku-deger-hesapla",
    en: "npv-irr-calculator"
  },
  name: {
    tr: "Net bugünkü değer ve iç verim oranı",
    en: "NPV and IRR calculator"
  },
  summary: {
    tr: "Yatırımın NBD, IRR ve geri dönüş süresi",
    en: "NPV, IRR and payback of an investment"
  },
  keywords: {
    tr: [
      "nbd hesapla",
      "iç verim oranı",
      "yatırım değerlendirme"
    ],
    en: [
      "npv calculator",
      "irr calculator",
      "investment appraisal"
    ]
  },
  howItWorks: {
    tr: "İlk yatırımı, iskonto oranını ve yıllık nakit akışlarını gir; net bugünkü değer, iç verim oranı (IRR) ve yatırımın kaç yılda geri döndüğü hesaplanır. NBD sıfırın üstündeyse yatırım istenen getiriyi sağlar.",
    en: "Enter the initial investment, discount rate and yearly cash flows to get net present value, internal rate of return (IRR) and the payback period. A positive NPV means the investment beats the required return."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
