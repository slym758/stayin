import { defineTool } from "@/core/define";

export default defineTool({
  id: "amount-in-words",
  category: "utilities",
  icon: "fileText",
  slug: {
    tr: "tutari-yaziya-cevir",
    en: "amount-in-words"
  },
  name: {
    tr: "Tutarı yazıyla yaz (fatura, çek)",
    en: "Amount in words (invoice, cheque)"
  },
  summary: {
    tr: "Fatura ve çekler için 'Yalnız …' biçiminde tutar yazısı",
    en: "Write money amounts in words for invoices and cheques"
  },
  keywords: {
    tr: [
      "yalnız yazı",
      "fatura yazıyla",
      "tutarı yazıya çevir"
    ],
    en: [
      "amount in words",
      "cheque writing",
      "money to words"
    ]
  },
  howItWorks: {
    tr: "Tutar lira-kuruş (ya da dolar-sent, avro, sterlin) olarak yazıya çevrilir. Türk faturalarındaki geleneksel biçim seçilirse kelimeler bitişik yazılır ve başına 'Yalnız' eklenir: Yalnız onikibindörtyüzelli Türk lirası yetmişbeş kuruş.",
    en: "The amount is written out with its currency and cents (lira, dollars, euros, pounds). Turkish invoice style joins the words and prefixes 'Yalnız', as Turkish invoices require."
  },
  io: {
    accepts: [],
    produces: []
  },
  chainable: false
});
