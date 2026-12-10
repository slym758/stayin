import { defineTool } from "@/core/define";

export default defineTool({
  id: "barcode-generator",
  category: "utilities",
  icon: "barcode",
  slug: {
    tr: "barkod-olustur",
    en: "barcode-generator"
  },
  name: {
    tr: "Barkod oluşturucu",
    en: "Barcode generator"
  },
  summary: {
    tr: "EAN-13, EAN-8, UPC-A ve Code 128 barkodu; kontrol basamağı otomatik",
    en: "EAN-13, EAN-8, UPC-A and Code 128 with automatic check digits"
  },
  keywords: {
    tr: [
      "barkod oluştur",
      "ean 13 barkod",
      "barkod yazdır"
    ],
    en: [
      "barcode generator",
      "ean-13 generator",
      "code 128 barcode"
    ]
  },
  howItWorks: {
    tr: "Barkod türünü seç ve numarayı yaz; EAN ve UPC'de kontrol basamağı eksikse otomatik eklenir, yanlışsa doğrusu gösterilir. Code 128 harf ve rakam kabul eder, kargo ve depo etiketleri için uygundur. Çizgi kalınlığını ve yüksekliği ayarlayıp PNG ya da baskıda net kalan SVG indir.",
    en: "Pick a type and enter the number; for EAN and UPC a missing check digit is added and a wrong one is corrected. Code 128 takes letters and digits, good for shipping and stock labels. Adjust bar width and height, then download PNG or print-sharp SVG."
  },
  io: {
    accepts: [],
    produces: [
      "image/png",
      "image/svg+xml"
    ]
  },
  chainable: false,
  featured: true
});
