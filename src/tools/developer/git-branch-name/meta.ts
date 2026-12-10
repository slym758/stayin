import { defineTool } from "@/core/define";

export default defineTool({
  id: "git-branch-name",
  category: "developer",
  icon: "gitBranch",
  slug: {
    tr: "git-dal-adi-olustur",
    en: "git-branch-name-generator"
  },
  name: {
    tr: "Git dal adı oluşturucu",
    en: "Git branch name generator"
  },
  summary: {
    tr: "Kayıt numarası ve açıklamadan temiz dal adları üret",
    en: "Clean branch names from a ticket and description"
  },
  keywords: {
    tr: [
      "git branch",
      "dal adı",
      "branch adı"
    ],
    en: [
      "git branch name",
      "branch naming",
      "feature branch name"
    ]
  },
  howItWorks: {
    tr: "Açıklama küçük harfe, Türkçe karaktersiz ve tireli biçime çevrilir; önüne tür (feature/, fix/…) ve kayıt numarası eklenir, sonuç istediğin uzunlukta kesilir. Her satır ayrı dal adı olur.",
    en: "The description is lowercased, stripped of accents and joined with dashes; the type (feature/, fix/…) and ticket number go in front and the result is cut to your maximum length. Each line becomes its own branch name."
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
