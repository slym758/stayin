import { defineTool } from "@/core/define";

export default defineTool({
  id: "chmod-calculator",
  category: "developer",
  icon: "lockKeyhole",
  slug: {
    tr: "chmod-hesaplayici",
    en: "chmod-calculator"
  },
  name: {
    tr: "chmod hesaplayıcı",
    en: "chmod calculator"
  },
  summary: {
    tr: "Unix dosya izinlerini kutucuklarla seç, 755 ve rwxr-xr-x olarak al",
    en: "Pick Unix permissions with checkboxes, get 755 and rwxr-xr-x"
  },
  keywords: {
    tr: [
      "chmod",
      "dosya izni",
      "linux izin"
    ],
    en: [
      "chmod calculator",
      "unix permissions",
      "file permissions"
    ]
  },
  howItWorks: {
    tr: "Sahip, grup ve diğerleri için okuma, yazma, çalıştırma kutucuklarını işaretle; sayısal (755), sembolik (rwxr-xr-x) karşılığı ve hazır chmod komutu oluşur. setuid, setgid ve yapışkan bit de desteklenir; 0755 ya da -rw-r--r-- yazarak ters yönde de çözebilirsin.",
    en: "Tick read, write and execute for owner, group and others to get the numeric (755) and symbolic (rwxr-xr-x) forms and a ready chmod command. setuid, setgid and the sticky bit are supported; type 0755 or -rw-r--r-- to decode the other way."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
