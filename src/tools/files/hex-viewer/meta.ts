import { defineTool } from "@/core/define";

export default defineTool({
  id: "hex-viewer",
  category: "files",
  icon: "fiHex",
  slug: {
    tr: "hex-goruntuleyici",
    en: "hex-viewer"
  },
  name: {
    tr: "Hex görüntüleyici",
    en: "Hex viewer"
  },
  summary: {
    tr: "Her dosyanın baytlarını onaltılık ve metin olarak incele",
    en: "Inspect any file's bytes as hex and text"
  },
  keywords: {
    tr: [
      "hex editör",
      "dosya baytları",
      "ikili dosya oku"
    ],
    en: [
      "hex viewer",
      "hex dump",
      "binary file viewer"
    ]
  },
  howItWorks: {
    tr: "Dosyayı bırak; baytlar 16'lık satırlar hâlinde konum, onaltılık değer ve okunabilir metinle sayfa sayfa gösterilir. Metin ya da boşluklu hex (50 4b 03 04) ara, sonuca tıklayıp o konuma git. 64 MB'a kadar okunur.",
    en: "Drop a file to see its bytes in rows of 16 with offset, hex and readable text, page by page. Search for text or spaced hex (50 4b 03 04) and jump to any match. Reads up to 64 MB."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
