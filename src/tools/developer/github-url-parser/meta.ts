import { defineTool } from "@/core/define";

export default defineTool({
  id: "github-url-parser",
  category: "developer",
  icon: "github",
  slug: {
    tr: "github-link-ayristir",
    en: "github-url-parser"
  },
  name: {
    tr: "GitHub linki ayrıştırıcı",
    en: "GitHub URL parser"
  },
  summary: {
    tr: "Sahip, depo, dal ve yolu bul; ham dosya, clone ve ZIP linklerini üret",
    en: "Owner, repo, branch and path, plus raw, clone and ZIP links"
  },
  keywords: {
    tr: [
      "github link",
      "raw link",
      "github clone"
    ],
    en: [
      "github url parser",
      "raw github link",
      "github clone url"
    ]
  },
  howItWorks: {
    tr: "github.com, git@github.com ve raw.githubusercontent.com biçimlerindeki adresler tanınır. Sahip, depo, dal ve dosya yolu çıkarılır; HTTPS ve SSH clone adresleri, ZIP indirme linki, ham dosya linki ve jsDelivr CDN adresi hazırlanır.",
    en: "github.com, git@github.com and raw.githubusercontent.com addresses are understood. Owner, repo, branch and file path are extracted and HTTPS/SSH clone URLs, the ZIP download link, the raw file link and a jsDelivr CDN URL are built."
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
