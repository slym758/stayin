import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-hashtags",
  category: "text",
  icon: "hash",
  slug: {
    tr: "hashtag-cikar",
    en: "extract-hashtags"
  },
  name: {
    tr: "Hashtag'leri çıkar",
    en: "Extract hashtags"
  },
  summary: {
    tr: "Gönderilerdeki bütün #etiketleri topla",
    en: "Collect every #hashtag from posts"
  },
  keywords: {
    tr: [
      "hashtag çıkar",
      "etiketleri listele",
      "hashtag bul"
    ],
    en: [
      "extract hashtags",
      "hashtag extractor",
      "find hashtags"
    ]
  },
  howItWorks: {
    tr: "Kelimenin başındaki # ile başlayan etiketler bulunur (Türkçe harfler dahil); 'x#y' gibi kelime içindekiler sayılmaz. Tekrarları çıkarıp sıralayabilirsin. Kendi ya da başkalarının gönderilerinin hangi etiketleri kullandığını görmek için.",
    en: "Tags starting with # at the start of a word are found (non-English letters included); ones inside words like 'x#y' are not. Remove duplicates and sort. See which tags your own or others' posts use."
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
