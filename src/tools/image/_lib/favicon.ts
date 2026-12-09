import { encodeIco } from "./ico";
import { pngBytes, squareIcon, stepDown, surface } from "./compose";

/** Everything a website needs from one square master image (512 px or larger). */
export async function faviconPack(master: OffscreenCanvas, background: string, name: string): Promise<File[]> {
  const png = async (size: number, file: string, bg?: string) => {
    let c = stepDown(master, size);
    if (bg) {
      // Apple ignores transparency and paints it black, so the touch icon gets a solid background.
      const { canvas, g } = surface(size, size);
      g.fillStyle = bg;
      g.fillRect(0, 0, size, size);
      g.drawImage(c, 0, 0);
      c = canvas;
    }
    return new File([await c.convertToBlob({ type: "image/png" })], file, { type: "image/png" });
  };
  const ico = encodeIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await pngBytes(stepDown(master, size)) }))));
  const manifest = {
    name,
    short_name: name,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    theme_color: background,
    background_color: background,
    display: "standalone",
  };
  const html = [
    '<link rel="icon" href="/favicon.ico" sizes="any">',
    '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
    '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
  ].join("\n");
  return [
    new File([ico as BlobPart], "favicon.ico", { type: "image/x-icon" }),
    await png(16, "favicon-16x16.png"),
    await png(32, "favicon-32x32.png"),
    await png(180, "apple-touch-icon.png", background),
    await png(192, "icon-192.png"),
    await png(512, "icon-512.png"),
    new File([JSON.stringify(manifest, null, 2)], "site.webmanifest", { type: "application/manifest+json" }),
    new File([html + "\n"], "favicon-head.html", { type: "text/html" }),
  ];
}

export { squareIcon };
