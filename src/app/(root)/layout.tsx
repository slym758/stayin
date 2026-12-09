import type { ReactNode } from "react";
import "../globals.css";
import { fontVariables } from "../fonts";
import { themeScript } from "../theme-script";

export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
