import { defineTool } from "@/core/define";

export default defineTool({
  id: "curl-converter",
  category: "developer",
  icon: "terminal",
  slug: {
    tr: "curl-kod-cevirici",
    en: "curl-converter"
  },
  name: {
    tr: "curl'den koda",
    en: "curl to code"
  },
  summary: {
    tr: "curl komutunu fetch, Axios, Python, Go, PHP ve PowerShell koduna çevir",
    en: "Turn a curl command into fetch, Axios, Python, Go, PHP or PowerShell"
  },
  keywords: {
    tr: [
      "curl çevir",
      "curl python",
      "curl fetch"
    ],
    en: [
      "curl to code",
      "curl to python",
      "curl to fetch"
    ]
  },
  howItWorks: {
    tr: "Komut, kabuk tırnak kurallarına göre (tek, çift, $'…' tırnaklar ve satır sonu \\ işaretleri) ayrıştırılır; -X, -H, -d, --data-raw, --json, -u, -G, -L, -k gibi seçenekler tanınır. Tarayıcı geliştirici araçlarındaki 'cURL olarak kopyala' çıktısını doğrudan yapıştırabilirsin. JSON gövdeler hedef dilin doğal biçimine çevrilir.",
    en: "The command is parsed with shell quoting rules (single, double and $'…' quotes and trailing \\ line breaks), and options such as -X, -H, -d, --data-raw, --json, -u, -G, -L and -k are understood. Paste a browser's 'Copy as cURL' output directly. JSON bodies become the target language's native form."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false,
  featured: true
});
