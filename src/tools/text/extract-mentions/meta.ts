import { defineTool } from "@/core/define";

export default defineTool({
  id: "extract-mentions",
  category: "text",
  icon: "mail",
  slug: {
    tr: "bahsetmeleri-cikar",
    en: "extract-mentions"
  },
  name: {
    tr: "@Bahsetmeleri çıkar",
    en: "Extract mentions"
  },
  summary: {
    tr: "Gönderilerdeki bütün @kullanıcı adlarını topla",
    en: "Collect every @username from posts"
  },
  keywords: {
    tr: [
      "mention çıkar",
      "kullanıcı adı bul",
      "etiketlenenler"
    ],
    en: [
      "extract mentions",
      "find usernames",
      "mention extractor"
    ]
  },
  howItWorks: {
    tr: "@ ile başlayan kullanıcı adları bulunur; e-posta adreslerinin içindeki @ sayılmaz ve sondaki nokta atılır. Tekrarları çıkarıp sıralayabilirsin. Bir yorum dizisinde kimlerin etiketlendiğini hızlıca görmek için.",
    en: "Usernames starting with @ are found; the @ inside email addresses is ignored and a trailing dot dropped. Remove duplicates and sort. Quickly see who was tagged in a thread."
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
