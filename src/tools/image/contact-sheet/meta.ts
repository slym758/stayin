import { defineTool } from "@/core/define";

export default defineTool({
  id: "contact-sheet",
  category: "image",
  icon: "grid",
  slug: {
    tr: "temas-baskisi",
    en: "contact-sheet"
  },
  name: {
    tr: "Fotoğraf kontakt sayfası",
    en: "Contact sheet"
  },
  summary: {
    tr: "Çok sayıda fotoğrafı adlarıyla tek bir ızgara sayfasında göster",
    en: "Show many photos with their names on one grid page"
  },
  keywords: {
    tr: [
      "kontakt sayfası",
      "fotoğraf ızgarası",
      "küçük resim sayfası",
      "kolaj ızgara",
      "toplu önizleme"
    ],
    en: [
      "contact sheet",
      "photo grid",
      "thumbnail sheet",
      "image overview",
      "photo index"
    ]
  },
  howItWorks: {
    tr: "Bütün fotoğraflar eşit hücrelere, oranları korunarak yerleştirilir; istersen her birinin altına dosya adı yazılır. Bir çekimden seçim yaptırmak, müşteriye hızlı bir önizleme göndermek ya da bir klasörün içeriğini tek bakışta görmek için kullanılır. Sütun sayısı, hücre boyutu, aralık ve arka plan rengi ayarlanabilir; sonuç tek bir JPG'dir.",
    en: "Every photo is placed in an equal cell with its proportions kept, optionally with the file name underneath. Use it to let someone pick from a shoot, send a client a quick preview or see a folder at a glance. Columns, cell size, gap and background are adjustable; the result is a single JPG."
  },
  io: {
    accepts: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/bmp",
      "image/avif"
    ],
    produces: [
      "image/jpeg"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
