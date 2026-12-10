import { defineTool } from "@/core/define";

export default defineTool({
  id: "utm-builder",
  category: "developer",
  icon: "megaphone",
  slug: {
    tr: "utm-olustur",
    en: "utm-builder"
  },
  name: {
    tr: "UTM kampanya linki oluşturucu",
    en: "UTM campaign URL builder"
  },
  summary: {
    tr: "Analitikte kampanyaları ayırmak için utm_ parametreli link üret",
    en: "Build links with utm_ tags to track campaigns in analytics"
  },
  keywords: {
    tr: [
      "utm oluştur",
      "kampanya linki",
      "google analytics"
    ],
    en: [
      "utm builder",
      "campaign url builder",
      "utm generator"
    ]
  },
  howItWorks: {
    tr: "Hedef adrese utm_source, utm_medium, utm_campaign, utm_term, utm_content ve utm_id parametreleri eklenir; adresteki eski UTM'ler değiştirilir, diğer parametreler korunur. Instagram, Google Ads, e-posta, QR gibi hazır kaynaklar ve raporlarda tekrar satırları önleyen küçük harf seçeneği vardır.",
    en: "utm_source, utm_medium, utm_campaign, utm_term, utm_content and utm_id are added to your URL; old UTM tags are replaced and other parameters kept. Presets for Instagram, Google Ads, email, QR and more, plus a lowercase option that avoids duplicate rows in reports."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
