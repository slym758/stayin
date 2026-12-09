import { Inter, JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";

export const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
export const schibsted = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["700", "800"], variable: "--font-schibsted", display: "swap" });
export const jetbrains = JetBrains_Mono({ subsets: ["latin", "latin-ext"], weight: ["500"], variable: "--font-jetbrains", display: "swap" });

export const fontVariables = `${inter.variable} ${schibsted.variable} ${jetbrains.variable}`;
