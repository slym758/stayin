"use client";

import { useEffect, useState } from "react";
import { openPdf, renderPage } from "./render";

interface Thumbs {
  count: number;
  /** JPEG data URLs, filled in page by page. */
  images: (string | undefined)[];
  error: string;
}

const EMPTY: Thumbs = { count: 0, images: [], error: "" };

/** Renders small previews of every page of a PDF, one after another. */
export function usePdfThumbs(file: Blob | null, width = 180): Thumbs {
  const [state, setState] = useState<{ file: Blob | null; thumbs: Thumbs }>({ file: null, thumbs: EMPTY });

  useEffect(() => {
    if (!file) return;
    let live = true;
    void (async () => {
      try {
        const doc = await openPdf(file);
        if (!live) return void doc.loadingTask.destroy();
        const count = doc.numPages;
        const images: (string | undefined)[] = Array(count).fill(undefined);
        setState({ file, thumbs: { count, images: [...images], error: "" } });
        const ratio = Math.min(2, window.devicePixelRatio || 1);
        for (let n = 1; n <= count && live; n++) {
          const page = await doc.getPage(n);
          const scale = (width * ratio) / page.getViewport({ scale: 1 }).width;
          const canvas = await renderPage(doc, n, scale);
          images[n - 1] = canvas.toDataURL("image/jpeg", 0.75);
          if (live) setState({ file, thumbs: { count, images: [...images], error: "" } });
        }
        await doc.loadingTask.destroy();
      } catch (e) {
        if (live) setState({ file, thumbs: { ...EMPTY, error: e instanceof Error ? e.message : String(e) } });
      }
    })();
    return () => {
      live = false;
    };
  }, [file, width]);

  // A different file than the one rendered means "still loading".
  return state.file === file ? state.thumbs : EMPTY;
}
