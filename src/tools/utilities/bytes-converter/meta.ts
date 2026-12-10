import { defineTool } from "@/core/define";

export default defineTool({
  id: "bytes-converter",
  category: "utilities",
  icon: "hardDrive",
  slug: {
    tr: "veri-boyutu-cevirici",
    en: "data-size-converter"
  },
  name: {
    tr: "Veri boyutu çevirici (KB, MB, GB)",
    en: "Data size converter"
  },
  summary: {
    tr: "Bayt, KB, MB, GB, TB ile KiB, MiB, GiB arasında çevir",
    en: "Convert bytes, KB, MB, GB, TB and KiB, MiB, GiB"
  },
  keywords: {
    tr: [
      "mb gb",
      "bayt çevir",
      "gib gb farkı"
    ],
    en: [
      "mb to gb",
      "bytes converter",
      "gib vs gb"
    ]
  },
  howItWorks: {
    tr: "Diski üreticiler 1000'lik (GB), işletim sistemleri çoğunlukla 1024'lük (GiB) birimlerle ölçer; bu yüzden 1 TB'lık disk Windows'ta 931 GB görünür. İki sistem ve bit tabanlı ağ hızları (Mb, Gb) birlikte desteklenir. Sonuç anında hesaplanır; altında aynı değerin bütün birimlerdeki karşılığı listelenir. Ok düğmesiyle birimlerin yerini değiştirebilirsin.",
    en: "Drive makers use 1000-based units (GB) while operating systems often use 1024-based ones (GiB), which is why a 1 TB drive shows as 931 GB. Both systems and bit-based network units (Mb, Gb) are supported. Results update instantly, with the value in every other unit listed below. Swap the units with the arrow button."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
