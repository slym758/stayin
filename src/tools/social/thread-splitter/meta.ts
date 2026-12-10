import { defineTool } from "@/core/define";

export default defineTool({
  id: "thread-splitter",
  category: "social",
  icon: "soThread",
  slug: {
    tr: "flood-bolucu",
    en: "thread-splitter"
  },
  name: {
    tr: "Flood (thread) bölücü",
    en: "Thread splitter"
  },
  summary: {
    tr: "Uzun yazıyı X, Threads ve Bluesky gönderilerine böl",
    en: "Split long text into posts for X, Threads and Bluesky"
  },
  keywords: {
    tr: [
      "flood yap",
      "tweet bölme",
      "uzun tweet"
    ],
    en: [
      "thread maker",
      "split tweet",
      "twitter thread"
    ]
  },
  howItWorks: {
    tr: "Uzun metni yapıştır ve platformu seç; metin önce paragraf, sonra cümle, gerekirse kelime sınırından sınırı aşmayan gönderilere bölünür. 1/5 gibi numaralar sınırın içinde hesaplanır. Her gönderiyi ayrı ayrı kopyalayabilirsin.",
    en: "Paste long text and pick a platform; it splits at paragraph, then sentence, then word boundaries into posts under the limit. Numbers like 1/5 fit inside the limit. Copy each post on its own."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false,
  featured: true
});
