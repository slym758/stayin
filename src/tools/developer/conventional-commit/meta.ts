import { defineTool } from "@/core/define";

export default defineTool({
  id: "conventional-commit",
  category: "developer",
  icon: "gitCommit",
  slug: {
    tr: "commit-mesaji-olustur",
    en: "conventional-commit-generator"
  },
  name: {
    tr: "Commit mesajı oluşturucu",
    en: "Conventional commit builder"
  },
  summary: {
    tr: "Conventional Commits kurallarına uygun commit mesajı yaz",
    en: "Write commit messages that follow Conventional Commits"
  },
  keywords: {
    tr: [
      "commit mesajı",
      "conventional commits",
      "git commit"
    ],
    en: [
      "conventional commit",
      "commit message generator",
      "semantic commit"
    ]
  },
  howItWorks: {
    tr: "Türü (feat, fix, docs…), kapsamı ve kısa açıklamayı seç; ayrıntı, geriye uyumsuz değişiklik notu ve kapatılan kayıt numaraları eklenir. Başlık uzunluğu, büyük harf ve sondaki nokta için uyarılar verilir; isteğe bağlı Gitmoji eklenir. Bu biçim, otomatik sürüm numarası ve değişiklik günlüğü araçlarının çalışmasını sağlar.",
    en: "Pick the type (feat, fix, docs…), scope and short description, and add a body, a breaking-change note and closed issue numbers. You get warnings about header length, capitals and trailing periods, and optional Gitmoji. This format lets automatic versioning and changelog tools work."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
