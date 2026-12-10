import { defineTool } from "@/core/define";

export default defineTool({
  id: "gitignore-generator",
  category: "developer",
  icon: "eyeOff",
  slug: {
    tr: "gitignore-olustur",
    en: "gitignore-generator"
  },
  name: {
    tr: ".gitignore oluşturucu",
    en: ".gitignore generator"
  },
  summary: {
    tr: "Dil, çatı, işletim sistemi ve editöre göre .gitignore hazırla",
    en: "Build a .gitignore for your languages, frameworks, OS and editor"
  },
  keywords: {
    tr: [
      "gitignore",
      "git yoksay",
      "gitignore şablonu"
    ],
    en: [
      "gitignore generator",
      "gitignore template",
      "git ignore file"
    ]
  },
  howItWorks: {
    tr: "Node, Python, Java, Go, Rust, .NET gibi diller; Next.js, Django, Laravel, Flutter, Unity gibi çatılar; macOS, Windows, Linux; VS Code ve JetBrains gibi editörler için yaygın kalıplar birleştirilir. Tekrarlanan satırlar atılır, kendi satırlarını ekleyebilirsin. .env dosyalarının yanlışlıkla gönderilmesini önlemeyi unutma.",
    en: "Common patterns for languages (Node, Python, Java, Go, Rust, .NET…), frameworks (Next.js, Django, Laravel, Flutter, Unity…), macOS, Windows and Linux, and editors like VS Code and JetBrains are combined. Duplicate lines are removed and you can add your own. Don't forget to keep .env files out of git."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
