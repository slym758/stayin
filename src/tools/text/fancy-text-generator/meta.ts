import { defineTool } from "@/core/define";

export default defineTool({
  id: "fancy-text-generator",
  category: "text",
  icon: "fancy",
  slug: {
    tr: "suslu-yazi-olusturucu",
    en: "fancy-text-generator"
  },
  name: {
    tr: "Süslü yazı oluşturucu",
    en: "Fancy text generator"
  },
  summary: {
    tr: "30 Unicode stilinde yazı: kalın, el yazısı, gotik, balon, ters…",
    en: "Text in 30 Unicode styles: bold, script, gothic, bubbles, upside down…"
  },
  keywords: {
    tr: [
      "süslü yazı",
      "instagram yazı tipi",
      "şekilli yazı",
      "farklı yazı stilleri"
    ],
    en: [
      "fancy text generator",
      "instagram fonts",
      "cool text",
      "font changer"
    ]
  },
  howItWorks: {
    tr: "Yazdığın metin aynı anda otuz stilde gösterilir; beğendiğini tek tıkla kopyala. Bunlar yazı tipi değil, Unicode'daki özel harflerdir, bu yüzden Instagram, X, TikTok, WhatsApp ve oyun kullanıcı adları gibi biçimlendirme desteklemeyen yerlerde de görünürler. Türkçe harfler aksanlarıyla birlikte dönüştürülür.",
    en: "Your text is shown in thirty styles at once; copy the one you like with a click. These aren't fonts but special Unicode letters, so they show up where formatting isn't supported: Instagram, X, TikTok, WhatsApp and game usernames. Accented letters convert with their accents."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown"
    ],
    produces: []
  },
  chainable: false,
  featured: true
});
