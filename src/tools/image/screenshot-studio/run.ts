import { defineRun } from "@/core/define";
import { eachImage, save } from "../_lib/compose";
import { mockup, type MockupOptions } from "../_lib/mockup";

export default defineRun<MockupOptions>({
  defaults: { frame: "browser", theme: "light", url: "stayin.app", title: "Stayin", backdrop: "lavender", custom: "#C7BFF3", padding: 8, shadow: true, radius: 1.2 },
  run: (files, o, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const canvas = mockup(bitmap, o);
      const transparent = o.backdrop === "transparent" || o.padding === 0 || o.frame !== "none" || o.radius > 0;
      return save(canvas, transparent ? "image/png" : "image/jpeg", file.name, `-${o.frame === "none" ? "studio" : o.frame}`, 0.95);
    }),
});
