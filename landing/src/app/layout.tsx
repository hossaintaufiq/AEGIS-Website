import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { JetBrains_Mono, Manrope, Press_Start_2P, Sora } from "next/font/google";
import { meta, theme } from "@/config/site";
import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-body" });
const display = Sora({ subsets: ["latin"], variable: "--font-display-face" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face" });
const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-pixel-face" });

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: { title: meta.title, description: meta.description, type: "website" },
};
export const viewport: Viewport = { themeColor: theme.bg };

const cssVars = Object.fromEntries(Object.entries(theme).map(([k, v]) => [`--${k}`, v])) as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable} ${pixel.variable}`} style={cssVars}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
