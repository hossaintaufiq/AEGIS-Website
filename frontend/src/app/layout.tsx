import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SITE_URL } from "@/config/app";
import "./globals.css";

const description = "Specialized AI agents watch, investigate and explain threats. Every consequential decision stays under human control.";

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: { default: "AEGIS: Autonomous AI defense. Human accountability.", template: "%s | AEGIS" },
  description,
  openGraph: { siteName: "AEGIS", type: "website", description },
};
export const viewport = { themeColor: "#08090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-amber focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
