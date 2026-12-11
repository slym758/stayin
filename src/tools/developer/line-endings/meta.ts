import { defineTool } from "@/core/define";

export default defineTool({
  id: "line-endings",
  category: "developer",
  icon: "dvEol",
  slug: {
    tr: "satir-sonu-donustur",
    en: "line-ending-converter"
  },
  name: {
    tr: "Satır sonu dönüştürücü (CRLF/LF)",
    en: "Line ending converter (CRLF/LF)"
  },
  summary: {
    tr: "Windows ve Linux satır sonlarını birbirine çevir",
    en: "Convert between Windows and Unix line endings"
  },
  keywords: {
    tr: [
      "crlf lf",
      "satır sonu karakteri",
      "windows linux satır sonu"
    ],
    en: [
      "crlf to lf",
      "line endings",
      "convert line breaks"
    ]
  },
  howItWorks: {
    tr: "Metindeki tüm satır sonları (CRLF, LF ya da CR karışık olsa bile) seçtiğin biçime çevrilir. Baştaki BOM silinebilir ve dosya tek bir satır sonuyla bitirilebilir. Git'te \"tüm satırlar değişti\" sorununu çözmek için.",
    en: "Every line ending (even a mix of CRLF, LF and CR) is converted to the style you pick. A leading BOM can be removed and the file ended with exactly one newline. Fixes \"every line changed\" diffs in Git."
  },
  io: {
    accepts: [
      "text/plain",
      "text/markdown",
      "text/csv",
      "text/html"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
