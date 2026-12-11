import { defineTool } from "@/core/define";

export default defineTool({
  id: "gradient-text-generator",
  category: "design",
  icon: "dsGradText",
  slug: {
    tr: "css-gradyan-yazi",
    en: "css-gradient-text"
  },
  name: {
    tr: "CSS gradyan yazı",
    en: "CSS gradient text"
  },
  summary: {
    tr: "Yazıya renk geçişi ver, CSS'ini kopyala",
    en: "Give text a colour gradient and copy the CSS"
  },
  keywords: {
    tr: [
      "renkli yazı css",
      "gradyan metin",
      "background-clip text"
    ],
    en: [
      "gradient text css",
      "css text gradient",
      "background clip text"
    ]
  },
  howItWorks: {
    tr: "İki ya da üç renk ve açı seç; yazı canlı önizlemede renk geçişiyle görünür. background-clip: text tekniğini kullanan CSS kodu kopyalanmaya hazırdır; tüm güncel tarayıcılarda çalışır.",
    en: "Choose two or three colours and an angle and see the text with the gradient live. The CSS uses background-clip: text, is ready to copy and works in all current browsers."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
