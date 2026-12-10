/** Configuration for every printable business document built on DocEditor. */

export type L = { tr: string; en: string };
export type Col = "date" | "code" | "description" | "quantity" | "price" | "vat" | "amount";

export interface DocKind {
  key: string;
  title: L;
  numberLabel: L;
  /** Second date beside the issue date (due, valid until, delivery); omit for none. */
  date2?: L;
  date2Days?: number;
  /** Extra header fields, e.g. "Related invoice" or "Payment method". */
  extra?: L[];
  parties: [L, L];
  cols: Col[];
  colLabels?: Partial<Record<Col, L>>;
  lines: { description: L; quantity: number; price: number; code?: string | L }[];
  vat: number;
  totalLabel: L;
  /** Print the total in words ("Yalnız …"), as on Turkish receipts. */
  words?: boolean;
  signatures?: L[];
  notesPh: L;
  notes?: L;
}

const l = (tr: string, en: string): L => ({ tr, en });
const SELLER = l("Düzenleyen", "From"), BUYER = l("Alıcı", "Bill to");

export const DOCS: Record<string, DocKind> = {
  invoice: {
    key: "stayin:invoice-draft", title: l("FATURA", "INVOICE"), numberLabel: l("Fatura no", "Invoice no"), date2: l("Son ödeme", "Due"), date2Days: 14,
    parties: [SELLER, BUYER], cols: ["description", "quantity", "price", "vat", "amount"], lines: [{ description: l("Hizmet bedeli", "Services"), quantity: 1, price: 1000 }], vat: 20,
    totalLabel: l("Genel toplam", "Total"), words: true, notesPh: l("IBAN, ödeme koşulları…", "Bank details, payment terms…"),
  },
  proforma: {
    key: "stayin:doc-proforma", title: l("PROFORMA FATURA", "PROFORMA INVOICE"), numberLabel: l("Proforma no", "Proforma no"), date2: l("Geçerlilik", "Valid until"), date2Days: 30,
    extra: [l("Teslim şekli", "Delivery terms")],
    parties: [l("Satıcı", "Seller"), BUYER], cols: ["code", "description", "quantity", "price", "vat", "amount"], lines: [{ description: l("Ürün", "Product"), quantity: 10, price: 250, code: "URN-001" }], vat: 20,
    totalLabel: l("Genel toplam", "Total"), notesPh: l("Ödeme: %50 peşin, kalan teslimde. Bu belge fatura yerine geçmez.", "Payment: 50% upfront, balance on delivery. This is not a tax invoice."),
    notes: l("Bu belge ön bilgilendirme amaçlıdır, fatura yerine geçmez.", "This is a preliminary document and not a tax invoice."),
  },
  quote: {
    key: "stayin:doc-quote", title: l("FİYAT TEKLİFİ", "QUOTATION"), numberLabel: l("Teklif no", "Quote no"), date2: l("Geçerlilik", "Valid until"), date2Days: 30,
    extra: [l("Proje / konu", "Project")],
    parties: [l("Teklifi veren", "From"), l("Müşteri", "Prepared for")], cols: ["description", "quantity", "price", "vat", "amount"],
    lines: [{ description: l("Tasarım", "Design"), quantity: 1, price: 15000 }, { description: l("Geliştirme", "Development"), quantity: 40, price: 750 }], vat: 20,
    totalLabel: l("Teklif toplamı", "Quote total"), signatures: [l("Onaylayan (müşteri)", "Accepted by (client)")],
    notesPh: l("Kapsam, teslim süresi, ödeme planı…", "Scope, timeline, payment schedule…"), notes: l("Teklif, geçerlilik tarihine kadar geçerlidir. Onay için imzalayıp geri göndermeniz yeterlidir.", "This quote is valid until the date above. Sign and return to accept."),
  },
  receipt: {
    key: "stayin:doc-receipt", title: l("TAHSİLAT MAKBUZU", "RECEIPT"), numberLabel: l("Makbuz no", "Receipt no"),
    extra: [l("Ödeme yöntemi", "Payment method")],
    parties: [l("Tahsil eden", "Received by"), l("Ödeyen", "Received from")], cols: ["description", "quantity", "price", "amount"],
    lines: [{ description: l("Kira bedeli — Aralık", "Rent — December"), quantity: 1, price: 15000 }], vat: 0,
    totalLabel: l("Tahsil edilen tutar", "Amount received"), words: true, signatures: [l("Tahsil eden", "Received by")],
    notesPh: l("Açıklama", "Notes"),
  },
  "purchase-order": {
    key: "stayin:doc-po", title: l("SATIN ALMA SİPARİŞİ", "PURCHASE ORDER"), numberLabel: l("Sipariş no", "PO number"), date2: l("Teslim tarihi", "Delivery date"), date2Days: 7,
    extra: [l("Teslim adresi", "Ship to")],
    parties: [l("Sipariş veren", "Buyer"), l("Tedarikçi", "Vendor")], cols: ["code", "description", "quantity", "price", "vat", "amount"],
    lines: [{ description: l("A4 fotokopi kâğıdı (koli)", "A4 copy paper (box)"), quantity: 5, price: 600, code: "KRT-A4" }], vat: 20,
    totalLabel: l("Sipariş toplamı", "Order total"), signatures: [l("Onaylayan", "Authorized by")],
    notesPh: l("Teslim ve ödeme koşulları", "Delivery and payment terms"),
  },
  "credit-note": {
    key: "stayin:doc-credit", title: l("İADE / ALACAK DEKONTU", "CREDIT NOTE"), numberLabel: l("Dekont no", "Credit note no"),
    extra: [l("İlgili fatura", "Original invoice"), l("İade nedeni", "Reason")],
    parties: [SELLER, l("Müşteri", "Customer")], cols: ["description", "quantity", "price", "vat", "amount"],
    lines: [{ description: l("İade edilen ürün", "Returned item"), quantity: 1, price: 500 }], vat: 20,
    totalLabel: l("Alacak tutarı", "Credit total"), words: true, notesPh: l("İade, belirtilen fatura tutarından düşülmüştür.", "This amount is credited against the invoice above."),
  },
  "packing-slip": {
    key: "stayin:doc-packing", title: l("SEVK / PAKET LİSTESİ", "PACKING SLIP"), numberLabel: l("Sipariş no", "Order no"), date2: l("Sevk tarihi", "Ship date"), date2Days: 0,
    extra: [l("Kargo / takip no", "Carrier / tracking"), l("Koli sayısı", "Packages")],
    parties: [l("Gönderen", "Ship from"), l("Alıcı", "Ship to")], cols: ["code", "description", "quantity"], colLabels: { quantity: l("Adet", "Qty") },
    lines: [{ description: l("Seramik kupa, beyaz", "Ceramic mug, white"), quantity: 2, price: 0, code: "KP-01" }, { description: l("Kahve çekirdeği 250 g", "Coffee beans 250 g"), quantity: 1, price: 0, code: "KH-250" }], vat: 0,
    totalLabel: l("Toplam adet", "Total items"), signatures: [l("Teslim eden", "Packed by"), l("Teslim alan", "Received by")],
    notesPh: l("Hasarlı ürünleri 3 gün içinde bildirin.", "Report damaged items within 3 days."),
  },
  "expense-report": {
    key: "stayin:doc-expense", title: l("MASRAF RAPORU", "EXPENSE REPORT"), numberLabel: l("Rapor no", "Report no"),
    extra: [l("Dönem / proje", "Period / project"), l("Avans", "Advance")],
    parties: [l("Çalışan", "Employee"), l("Şirket / departman", "Company / department")], cols: ["date", "code", "description", "price", "vat", "amount"],
    colLabels: { code: l("Kategori", "Category"), price: l("Tutar", "Amount"), amount: l("KDV dahil", "Incl. VAT") },
    lines: [{ description: l("Ankara uçak bileti", "Flight to Ankara"), quantity: 1, price: 2400, code: l("Ulaşım", "Travel") }, { description: l("Müşteri yemeği", "Client dinner"), quantity: 1, price: 1800, code: l("Yemek", "Meals") }], vat: 20,
    totalLabel: l("Toplam masraf", "Total expenses"), signatures: [l("Çalışan", "Employee"), l("Onaylayan yönetici", "Approved by")],
    notesPh: l("Fişler ekte sunulmuştur.", "Receipts are attached."),
  },
  "hourly-invoice": {
    key: "stayin:doc-hourly", title: l("HİZMET FATURASI (SAATLİK)", "TIMESHEET INVOICE"), numberLabel: l("Fatura no", "Invoice no"), date2: l("Son ödeme", "Due"), date2Days: 14,
    extra: [l("Dönem", "Period")],
    parties: [SELLER, BUYER], cols: ["date", "description", "quantity", "price", "vat", "amount"],
    colLabels: { quantity: l("Saat", "Hours"), price: l("Saat ücreti", "Rate") },
    lines: [{ description: l("Arayüz geliştirme", "Front-end development"), quantity: 6.5, price: 900 }, { description: l("Toplantı ve planlama", "Meeting and planning"), quantity: 1.5, price: 900 }], vat: 20,
    totalLabel: l("Genel toplam", "Total"), words: true, notesPh: l("IBAN, ödeme koşulları…", "Bank details, payment terms…"),
  },
};
