import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { NetworkBackground } from "@/components/backdrop/network-background";
import { SITE_URL } from "@/config/app";
import "./globals.css";

const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-pixel-face" });

const description = "Specialized AI agents watch, investigate and explain threats. Every consequential decision stays under human control.";

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: { default: "AEGIS: Autonomous AI defense. Human accountability.", template: "%s | AEGIS" },
  description,
  openGraph: { siteName: "AEGIS", type: "website", description },
};
export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${pixel.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
        <NetworkBackground />
        {children}
      </body>
    </html>
  );
}
