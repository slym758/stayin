import { Figtree, JetBrains_Mono } from "next/font/google";

/* One family for headings and text ("Cam" design). Self-hosted at build time, so no font request leaves the site. */
export const figtree = Figtree({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-figtree", display: "swap" });
export const jetbrains = JetBrains_Mono({ subsets: ["latin", "latin-ext"], weight: ["500"], variable: "--font-jetbrains", display: "swap" });

export const fontVariables = `${figtree.variable} ${jetbrains.variable}`;
