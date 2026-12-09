import { defineTool } from "@/core/define";

export default defineTool({
  id: "file-inspector",
  category: "files",
  icon: "filesearch",
  slug: { tr: "dosya-incele", en: "file-inspector" },
  name: { tr: "Dosya türünü incele", en: "File type inspector" },
  summary: { tr: "Bir dosyanın gerçekte ne olduğunu, boyutunu ve özetini gör", en: "See what a file really is, its size and its checksum" },
  keywords: { tr: ["dosya türü", "uzantı", "dosya ne", "sahte pdf", "exe"], en: ["file type", "what is this file", "magic bytes", "fake extension", "file signature"] },
  howItWorks: {
    tr: "Dosyanın adı değil, ilk baytları okunur: her biçimin kendine özgü bir imzası vardır. Uzantı ile içerik uyuşmazsa uyarılırsın; örneğin \".pdf\" adlı bir dosya aslında program olabilir.",
    en: "The file's first bytes are read, not its name: every format has its own signature. You are warned when the extension and the content disagree, for example a \".pdf\" that is really a program.",
  },
  io: { accepts: ["*/*"], produces: [] },
  chainable: false,
});
