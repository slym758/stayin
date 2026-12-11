import { defineTool } from "@/core/define";

export default defineTool({
  id: "withholding-tax",
  category: "business",
  icon: "bzStopaj",
  slug: {
    tr: "stopaj-hesaplama",
    en: "withholding-tax-calculator"
  },
  name: {
    tr: "Stopaj hesaplama (netten brüte)",
    en: "Withholding tax calculator"
  },
  summary: {
    tr: "Kira ve serbest meslekte net ⇄ brüt ve stopaj tutarı",
    en: "Net ⇄ gross and the tax withheld on rent or fees"
  },
  keywords: {
    tr: [
      "stopaj hesapla",
      "netten brüte kira",
      "serbest meslek stopaj"
    ],
    en: [
      "withholding tax",
      "net to gross",
      "gross up calculator"
    ]
  },
  howItWorks: {
    tr: "Net ya da brüt tutarı ve stopaj oranını gir; diğer tutar ve kesilecek stopaj hesaplanır. İşyeri kirasında net kirayı brüte çevirmek ya da serbest meslek makbuzunun brütünü bulmak için.",
    en: "Enter a net or gross amount and the withholding rate to get the other amount and the tax withheld. For grossing up commercial rent or freelance fees."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
