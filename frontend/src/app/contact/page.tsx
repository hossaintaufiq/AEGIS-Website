import Link from "next/link";
import { Button } from "@/components/button";
import { BOOKING_URL, CONTACT_EMAIL } from "@/config/app";
import { SiteFooter, SiteHeader } from "@/features/marketing/site-chrome";

export const metadata = { title: "Book a call" };

const BRING = [
  { title: "Your login and site", text: "Where customers sign in, where the site is hosted and whether you can read its web server logs." },
  { title: "Who decides", text: "The people who may approve a block or a sign-out, including out of hours." },
  { title: "What worries you", text: "A past attack, a compliance question or a system you cannot afford to lose." },
];

export default function Contact() {
  const open = BOOKING_URL || CONTACT_EMAIL;
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h1 className="display max-w-3xl text-4xl sm:text-6xl">Book a call</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          {open ? "Thirty minutes is enough to see whether AEGIS fits what you run." : "Call booking is not open yet. You can see how AEGIS works in the demo today."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {BOOKING_URL && <Button asChild variant="amber" size="lg"><a href={BOOKING_URL}>Pick a time</a></Button>}
          {CONTACT_EMAIL && <Button asChild size="lg"><a href={`mailto:${CONTACT_EMAIL}?subject=AEGIS%20call`}>Email us</a></Button>}
          <Button asChild variant="outline" size="lg"><Link href="/demo">Try the demo</Link></Button>
        </div>
        <h2 className="display mt-16 text-2xl">What to bring</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {BRING.map((b) => <li key={b.title} className="notch bg-surface p-6"><h3 className="font-semibold">{b.title}</h3><p className="mt-2 text-sm text-muted">{b.text}</p></li>)}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
