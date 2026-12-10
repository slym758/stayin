import { defineTool } from "@/core/define";

export default defineTool({
  id: "quote-generator",
  category: "business",
  icon: "fileSignature",
  slug: {
    tr: "teklif-hazirla",
    en: "quote-generator"
  },
  name: {
    tr: "Fiyat teklifi hazırla",
    en: "Quote generator"
  },
  summary: {
    tr: "Geçerlilik tarihli, müşteri onay imzalı fiyat teklifi",
    en: "Price quotes with a validity date and a client sign-off line"
  },
  keywords: {
    tr: [
      "fiyat teklifi",
      "teklif formu",
      "teklif şablonu"
    ],
    en: [
      "quote generator",
      "quotation template",
      "estimate maker"
    ]
  },
  howItWorks: {
    tr: "Hizmet ya da ürün kalemlerini, geçerlilik tarihini ve proje adını gir; müşterinin onaylayıp imzalayacağı bir alanla birlikte profesyonel bir teklif çıkar. Belge bu tarayıcıda hazırlanır, taslak ve firma bilgilerin yalnızca bu cihazda saklanır; logo ve düzenleyen bilgisi diğer belgelerle ortak kullanılır. \"PDF kaydet / yazdır\" ile tarayıcının yazdırma penceresinde \"PDF olarak kaydet\"i seç.",
    en: "Enter services or products, a validity date and the project name to get a professional quote with a line for the client to sign. The document is made in this browser and your draft and company details stay on this device; the logo and sender details are shared with the other documents. Use \"Save PDF / print\" and pick \"Save as PDF\" in the print dialog."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
