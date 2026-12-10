import { defineTool } from "@/core/define";

export default defineTool({
  id: "bold-text-generator",
  category: "text",
  icon: "bold",
  slug: {
    tr: "kalin-yazi-olusturucu",
    en: "bold-text-generator"
  },
  name: {
    tr: "Kalın yazı oluşturucu",
    en: "Bold text generator"
  },
  summary: {
    tr: "Her yere yapıştırılabilen 𝐤𝐚𝐥ı𝐧 Unicode yazı",
    en: "𝐁𝐨𝐥𝐝 Unicode text that pastes anywhere"
  },
  keywords: {
    tr: [
      "kalın yazı",
      "instagram kalın yazı",
      "bold yazı"
    ],
    en: [
      "bold text generator",
      "bold font for instagram",
      "unicode bold"
    ]
  },
  howItWorks: {
    tr: "Harfler Unicode'daki kalın matematik harfleriyle değiştirilir; bu yüzden biçimlendirme desteklemeyen yerlerde (Instagram biyografisi, X, YouTube yorumları) bile kalın görünür. Türkçe harflerde aksan işareti kalın harfin üstüne eklenir. Kısa vurgular için idealdir; ekran okuyucular bu harfleri iyi okuyamayabilir.",
    en: "Letters are swapped for Unicode's bold math letters, so they look bold even where formatting isn't supported (Instagram bios, X, YouTube comments). Accented letters keep their accent on the bold base. Best for short emphasis; screen readers may not read them well."
  },
  io: {
    accepts: [
      "text/plain",
      "text/csv",
      "text/markdown",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
