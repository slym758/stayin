"use client";

import { openPdf } from "./render";

/** Selectable text of every page, one string per page. */
export async function extract(file: File, onPage: (p: number, n: number) => void): Promise<string[]> {
  const doc = await openPdf(file);
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    let s = "";
    for (const item of content.items) {
      if (!("str" in item)) continue;
      s += item.str + (item.hasEOL ? "\n" : "");
    }
    pages.push(s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim());
    page.cleanup();
    onPage(i, doc.numPages);
  }
  void doc.cleanup();
  return pages;
}
