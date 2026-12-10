import { defineTool } from "@/core/define";

export default defineTool({
  id: "text-cleaner",
  category: "text",
  icon: "cleaner",
  slug: {
    tr: "metin-temizleyici",
    en: "text-cleaner"
  },
  name: {
    tr: "Metin temizleyici",
    en: "Text cleaner"
  },
  summary: {
    tr: "Dağınık metindeki fazla boşluk, boş satır ve görünmez karakterleri tek seferde temizle",
    en: "Clean extra spaces, blank lines and invisible characters out of messy text in one go"
  },
  keywords: {
    tr: [
      "metin temizle",
      "fazla boşluk sil",
      "kopyala yapıştır düzelt",
      "görünmez karakter sil"
    ],
    en: [
      "text cleaner",
      "clean up text",
      "remove extra spaces",
      "fix pasted text"
    ]
  },
  howItWorks: {
    tr: "PDF'ten, e-postadan ya da web sayfasından kopyaladığın metin genelde bozuk gelir: çift boşluklar, üst üste boş satırlar, görünmez sıfır genişlikli karakterler, kıvrık tırnaklar. Hangi temizliklerin yapılacağını anahtarlardan seç; sonuç yazdıkça güncellenir. İstersen HTML etiketlerini de söker, tekrar eden satırları atar.",
    en: "Text copied from PDFs, emails or web pages often arrives broken: double spaces, stacks of blank lines, invisible zero-width characters, curly quotes. Pick which clean-ups to apply with the switches; the result updates as you type. It can also strip HTML tags and drop duplicate lines."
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
  chainable: true,
  featured: true
});
