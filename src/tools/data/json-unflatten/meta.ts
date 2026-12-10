import { defineTool } from "@/core/define";

export default defineTool({
  id: "json-unflatten",
  category: "data",
  icon: "layers",
  slug: {
    tr: "json-ic-ice-yap",
    en: "json-unflatten"
  },
  name: {
    tr: "JSON'u iç içe yap",
    en: "JSON unflatten"
  },
  summary: {
    tr: "a.b.c anahtarlarını yeniden iç içe nesnelere çevir",
    en: "Turn a.b.c keys back into nested JSON"
  },
  keywords: {
    tr: [
      "json iç içe",
      "json unflatten",
      "noktalı anahtar"
    ],
    en: [
      "json unflatten",
      "dot notation to json",
      "nest json"
    ]
  },
  howItWorks: {
    tr: "Noktalı (ya da seçtiğin ayırıcıyla yazılmış) anahtarlar bölünür ve iç içe nesneler kurulur; sayısal parçalar ve [0] biçimi diziye dönüşür. Düzleştirme aracının tersidir.",
    en: "Dotted keys (or keys with your separator) are split and nested objects built; numeric parts and the [0] form become arrays. The reverse of the flatten tool."
  },
  io: {
    accepts: [
      "application/json",
      "text/plain"
    ],
    produces: [
      "application/json"
    ]
  },
  chainable: true
});
