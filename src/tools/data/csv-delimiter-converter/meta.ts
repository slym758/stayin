import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-delimiter-converter",
  category: "data",
  icon: "table",
  slug: {
    tr: "csv-ayirici-degistir",
    en: "csv-delimiter-converter"
  },
  name: {
    tr: "CSV ayırıcısını değiştir",
    en: "CSV delimiter converter"
  },
  summary: {
    tr: "Virgül, noktalı virgül, sekme ve dikey çizgi arasında çevir",
    en: "Switch between comma, semicolon, tab and pipe"
  },
  keywords: {
    tr: [
      "csv ayırıcı",
      "noktalı virgül csv",
      "excel csv türkçe"
    ],
    en: [
      "csv delimiter",
      "semicolon csv",
      "change csv separator"
    ]
  },
  howItWorks: {
    tr: "Kaynak ayırıcı otomatik bulunur (ya da sen seçersin), veri tırnak kurallarına uygun okunur ve hedef ayırıcıyla yeniden yazılır. Türkçe Excel'in noktalı virgüllü CSV'lerini diğer programlara, ya da tersine aktarmak için.",
    en: "The source delimiter is detected (or chosen), data is read with proper quoting and rewritten with the target delimiter. For moving semicolon CSVs from European-locale Excel to other programs, or back."
  },
  io: {
    accepts: [
      "text/csv",
      "text/plain"
    ],
    produces: [
      "text/csv"
    ]
  },
  chainable: true
});
