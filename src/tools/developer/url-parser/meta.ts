import { defineTool } from "@/core/define";

export default defineTool({
  id: "url-parser",
  category: "developer",
  icon: "globe",
  slug: {
    tr: "url-ayristir",
    en: "url-parser"
  },
  name: {
    tr: "URL ayrıştırıcı",
    en: "URL parser"
  },
  summary: {
    tr: "Adresi protokol, alan adı, yol, parametre ve parçalara ayır",
    en: "Break a URL into protocol, host, path, query and fragment"
  },
  keywords: {
    tr: [
      "url parçala",
      "link analiz",
      "url parametreleri"
    ],
    en: [
      "url parser",
      "parse url",
      "url breakdown"
    ]
  },
  howItWorks: {
    tr: "Tarayıcının kendi URL ayrıştırıcısı kullanılır: protokol, kullanıcı, alan adı, port (varsayılanı dahil), yol, sorgu, # parçası ve her sorgu parametresi çözülmüş olarak listelenir. Parola varsa gizlenir. Yönlendirme ve kampanya linklerini anlamak için.",
    en: "The browser's own URL parser is used: protocol, user, host, port (including the default), path, query, fragment and every query parameter, decoded. Any password is hidden. For understanding redirect and campaign links."
  },
  io: {
    accepts: [
      "text/plain"
    ],
    produces: [
      "text/plain"
    ]
  },
  chainable: true
});
