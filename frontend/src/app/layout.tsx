import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SITE_URL } from "@/config/app";
import { THEME_KEY } from "@/config/theme";
import "./globals.css";

const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-pixel-face" });
/** Applies a saved theme before first paint, so the page does not flash the default colours. */
const restoreTheme = `try{if(localStorage.getItem("${THEME_KEY}")==="matrix")document.documentElement.dataset.theme="matrix"}catch(e){}`;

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
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${pixel.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-amber focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
