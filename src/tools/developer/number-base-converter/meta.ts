import { defineTool } from "@/core/define";

export default defineTool({
  id: "number-base-converter",
  category: "developer",
  icon: "binary",
  slug: {
    tr: "sayi-tabani-cevirici",
    en: "number-base-converter"
  },
  name: {
    tr: "Sayı tabanı dönüştürücü",
    en: "Number base converter"
  },
  summary: {
    tr: "İkili, sekizli, onlu, onaltılı ve 2–36 arası her tabanda çevir",
    en: "Convert between binary, octal, decimal, hex and any base 2–36"
  },
  keywords: {
    tr: [
      "ikili onluk",
      "hex çevir",
      "taban dönüştür"
    ],
    en: [
      "base converter",
      "binary to decimal",
      "hex to decimal"
    ]
  },
  howItWorks: {
    tr: "Hangi kutuya yazarsan diğerleri anında güncellenir. Sayılar BigInt ile hesaplandığı için çok büyük değerlerde de hassasiyet kaybı olmaz; 0x, 0b, 0o ön ekleri, alt çizgi ayırıcılar ve eksi sayılar kabul edilir. İkili ve onaltılı sonuçlar okunması kolay gruplara ayrılır.",
    en: "Type in any box and the others update instantly. Numbers are computed as BigInt, so huge values keep full precision; 0x, 0b and 0o prefixes, underscore separators and negative numbers are accepted. Binary and hex results are grouped for easier reading."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
