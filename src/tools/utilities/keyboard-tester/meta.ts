import { defineTool } from "@/core/define";

export default defineTool({
  id: "keyboard-tester",
  category: "utilities",
  icon: "keyboard",
  slug: {
    tr: "klavye-test",
    en: "keyboard-tester"
  },
  name: {
    tr: "Klavye test aracı",
    en: "Keyboard tester"
  },
  summary: {
    tr: "Her tuşun çalışıp çalışmadığını ve key/code değerlerini gör",
    en: "Check every key works and see its key and code values"
  },
  keywords: {
    tr: [
      "klavye test",
      "tuş testi",
      "keycode"
    ],
    en: [
      "keyboard tester",
      "key test",
      "javascript keycode"
    ]
  },
  howItWorks: {
    tr: "Bastığın her tuş ekrandaki klavyede yanar ve test edildi olarak işaretlenir; aynı anda kaç tuşun algılandığı görülür. Son tuşun JavaScript key, code, keyCode, konum ve değiştirici değerleri gösterilir; klavye kısayolu yazan geliştiriciler için de kullanışlıdır.",
    en: "Each key you press lights up on the on-screen keyboard and is marked as tested, and you can see how many keys register at once. The last key's JavaScript key, code, keyCode, location and modifiers are shown, handy when writing shortcuts."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
