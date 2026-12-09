import { defineTool } from "@/core/define";

export default defineTool({
  id: "split-image",
  category: "image",
  icon: "grid3",
  slug: {
    tr: "resmi-parcala",
    en: "split-image"
  },
  name: {
    tr: "Resmi parçalara böl",
    en: "Split image into a grid"
  },
  summary: {
    tr: "Resmi ızgara parçalarına ayır: Instagram ızgarası ve kaydırmalı gönderi",
    en: "Cut an image into grid tiles: Instagram grid and carousel posts"
  },
  keywords: {
    tr: [
      "resim böl",
      "instagram ızgara",
      "carousel böl",
      "panorama böl",
      "resmi parçala"
    ],
    en: [
      "split image",
      "instagram grid maker",
      "carousel splitter",
      "image grid cutter",
      "panorama split"
    ]
  },
  howItWorks: {
    tr: "Satır ve sütun sayısını seç; resim eşit parçalara kesilir, piksel kaybı olmadan. Hazır düzenler: 3×3 profil ızgarası, 2'li ve 3'lü kaydırmalı gönderi (panoramalar için ideal) ve üst/alt. Parçalar -r1c1, -r1c2 gibi adlarla satır satır çıkar ve ZIP olarak inebilir. Instagram ızgarasında en son paylaşılan en üstte göründüğü için parçaları sondan başa doğru paylaş.",
    en: "Choose rows and columns and the image is cut into equal pieces with no pixel loss. Presets: a 3×3 profile grid, 2- and 3-slide carousels (great for panoramas) and top/bottom halves. Pieces come out row by row, named like -r1c1, -r1c2, and can be downloaded as a ZIP. On Instagram the latest post shows first, so post the pieces last to first."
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
      "image/*"
    ],
    multiple: true
  },
  chainable: true,
  worker: true
});
