import { defineTool } from "@/core/define";

export default defineTool({
  id: "html-decode",
  category: "developer",
  icon: "code",
  slug: {
    tr: "html-coz",
    en: "html-decode"
  },
  name: {
    tr: "HTML kodlarını çöz",
    en: "HTML decoder"
  },
  summary: {
    tr: "&amp; &#39; &euro; gibi kodları gerçek karakterlere çevir",
    en: "Turn &amp;, &#39; and &euro; back into characters"
  },
  keywords: {
    tr: [
      "html entity çöz",
      "html decode",
      "&amp; düzelt"
    ],
    en: [
      "html decode",
      "unescape html",
      "html entities to text"
    ]
  },
  howItWorks: {
    tr: "Adlandırılmış (&amp;, &nbsp;, &euro;…), ondalık (&#39;) ve onaltılık (&#x1F642;) karakter kodları çözülür. Veritabanından ya da API'den iki kez kodlanmış gelen metinleri ve kaynak kodunda gördüğün kaçışlı yazıları okumak için.",
    en: "Named (&amp;, &nbsp;, &euro;…), decimal (&#39;) and hex (&#x1F642;) references are decoded. For text that came double-encoded from a database or API, or escaped strings you see in source."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
