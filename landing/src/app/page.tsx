import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Inside } from "@/components/Inside";
import { NetworkBackground } from "@/components/NetworkBackground";
import { Spotlight } from "@/components/Spotlight";
import { Cta, Faq, Features, Footer, How, Response, Speeds, Statement, Ticker, UseCases } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <NetworkBackground />
      <Spotlight />
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Statement />
        <Inside />
        <How />
        <Speeds />
        <Features />
        <Response />
        <UseCases />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
