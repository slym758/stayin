import { defineTool } from "@/core/define";

export default defineTool({
  id: "flatten-pdf",
  category: "pdf",
  icon: "pdfFlatten",
  slug: {
    tr: "pdf-duzlestir",
    en: "flatten-pdf"
  },
  name: {
    tr: "PDF formunu düzleştir",
    en: "Flatten a PDF form"
  },
  summary: {
    tr: "Doldurulmuş form alanlarını sabit içeriğe çevir",
    en: "Turn filled form fields into fixed content"
  },
  keywords: {
    tr: [
      "pdf form kilitle",
      "form alanlarını sabitle",
      "düzenlenemez pdf"
    ],
    en: [
      "flatten pdf form",
      "lock form fields",
      "non editable pdf"
    ]
  },
  howItWorks: {
    tr: "Form alanlarındaki değerler sayfaya kalıcı olarak işlenir ve alanlar kaldırılır; artık değiştirilemez ve her görüntüleyicide aynı görünür. Doldurduğun bir başvuruyu göndermeden önce kullan.",
    en: "Values in form fields are drawn permanently onto the page and the fields are removed, so they can no longer be changed and look the same in every viewer. Use it before sending a filled application."
  },
  io: {
    accepts: [
      "application/pdf"
    ],
    produces: [
      "application/pdf"
    ],
    multiple: true
  },
  chainable: true
});
