"use client";

import type { PDFDocumentProxy } from "pdfjs-dist";
import { PDF_ENCRYPTED, PDF_INVALID } from "./pdf";

const BASE = "/vendor/pdfjs/";

/** pdf.js is large, so it loads only when a PDF is actually opened. */
async function pdfjs() {
  const lib = await import("pdfjs-dist");
  lib.GlobalWorkerOptions.workerSrc = `${BASE}pdf.worker.min.mjs`;
  return lib;
}

export async function openPdf(file: Blob): Promise<PDFDocumentProxy> {
  const lib = await pdfjs();
  try {
    return await lib.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      cMapUrl: `${BASE}cmaps/`,
      standardFontDataUrl: `${BASE}standard_fonts/`,
      wasmUrl: `${BASE}wasm/`,
      iccUrl: `${BASE}iccs/`,
    }).promise;
  } catch (e) {
    throw new Error(e instanceof lib.PasswordException ? PDF_ENCRYPTED : PDF_INVALID);
  }
}

/**
 * Render one page (1-based) to a canvas at the given scale (1 = 72 dpi).
 * "print" is for exports: pdf.js then skips requestAnimationFrame, which browsers pause
 * in background tabs, so a conversion keeps going while the user looks elsewhere.
 */
export async function renderPage(doc: PDFDocumentProxy, pageNumber: number, scale: number, intent: "display" | "print" = "display", background = "#ffffff"): Promise<HTMLCanvasElement> {
  const page = await doc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvas, viewport, background, intent }).promise;
  page.cleanup();
  return canvas;
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("encode"))), type, quality));
}
