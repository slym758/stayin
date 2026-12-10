import { defineTool } from "@/core/define";

export default defineTool({
  id: "csv-split-column",
  category: "data",
  icon: "split",
  slug: {
    tr: "csv-sutun-bol",
    en: "csv-column-splitter"
  },
  name: {
    tr: "CSV sütununu böl",
    en: "Column splitter"
  },
  summary: {
    tr: "Bir sütunu ayırıcıya göre birden çok sütuna ayır",
    en: "Split one column into several by a delimiter"
  },
  keywords: {
    tr: [
      "sütun böl",
      "ad soyad ayır",
      "csv sütun ayır"
    ],
    en: [
      "split column",
      "split csv column",
      "split full name"
    ]
  },
  howItWorks: {
    tr: "Seçtiğin sütun (adıyla ya da numarasıyla) verdiğin ayırıcıdan bölünür ve yerinde ad_1, ad_2… sütunları açılır. En fazla parça sayısı vererek 'Mehmet Ali Kaya'yı 'Mehmet' ve 'Ali Kaya' gibi ikiye ayırabilirsin.",
    en: "The column you pick (by name or number) is split on your separator and replaced by name_1, name_2… columns. Set a maximum number of parts to split 'Grace Brewster Hopper' into 'Grace' and 'Brewster Hopper'."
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
