"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button, LinkButton } from "@/components/button";
import { BOOKING_URL, CONTACT_EMAIL } from "@/config/app";

const TYPES = { product: "Product enquiry", enterprise: "Enterprise enquiry", investor: "Investor conversation", demo: "Demo request" } as const;
type Errors = Partial<Record<"name" | "email" | "message", string>>;
const field = "mt-2 w-full rounded-lg border border-muted/60 bg-bg px-4 aria-[invalid=true]:border-accent";

/** There is no server to send to, so this prepares an email that the visitor sends themselves. */
export function ContactForm() {
  const asked = useSearchParams().get("type");
  const [data, setData] = useState({ type: asked && asked in TYPES ? asked : "product", name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<{ text: string; href: string } | null>(null);
  const [copied, setCopied] = useState("");

  const set = (key: keyof typeof data) => (e: { target: { value: string } }) => { setData({ ...data, [key]: e.target.value }); setDraft(null); setCopied(""); };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: Errors = {};
    if (!data.name.trim()) found.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) found.email = "Enter a valid email address.";
    if (data.message.trim().length < 10) found.message = "Write at least 10 characters.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (e.currentTarget.elements.namedItem(first) as HTMLElement).focus();
    const subject = `AEGIS: ${TYPES[data.type as keyof typeof TYPES]}`;
    const body = `${data.message.trim()}\n\n${data.name.trim()}\n${data.email.trim()}${data.company.trim() ? `\n${data.company.trim()}` : ""}`;
    const href = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : "";
    setDraft({ text: `${subject}\n\n${body}`, href });
    if (href) window.location.href = href;
  };

  const input = (key: "name" | "email" | "company", label: string, type = "text", auto = "name") => (
    <div>
      <label htmlFor={key} className="text-sm font-medium">{label}</label>
      <input id={key} name={key} type={type} autoComplete={auto} value={data[key]} onChange={set(key)} maxLength={120} aria-invalid={key in errors} aria-describedby={key in errors ? `${key}-error` : undefined} className={`${field} min-h-12`} />
      {key in errors && <p id={`${key}-error`} className="mt-1 text-sm text-accent">{errors[key as "name"]}</p>}
    </div>
  );

  return (
    <div className="plate p-6 sm:p-8">
      <form noValidate onSubmit={submit} className="space-y-5">
        <div>
          <label htmlFor="type" className="text-sm font-medium">What is this about?</label>
          <select id="type" value={data.type} onChange={set("type")} className={`${field} min-h-12`}>{Object.entries(TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">{input("name", "Name")}{input("email", "Email", "email", "email")}</div>
        {input("company", "Company (optional)", "text", "organization")}
        <div>
          <label htmlFor="message" className="text-sm font-medium">Message</label>
          <textarea id="message" name="message" rows={5} maxLength={2000} value={data.message} onChange={set("message")} aria-invalid={"message" in errors} aria-describedby={errors.message ? "message-error" : undefined} className={`${field} py-3`} />
          {errors.message && <p id="message-error" className="mt-1 text-sm text-accent">{errors.message}</p>}
        </div>
        <Button type="submit" size="lg">{CONTACT_EMAIL ? "Open in my email app" : "Prepare my message"}</Button>
        <p className="text-sm text-muted">This website does not send or store your message.</p>
      </form>
      <div role="status">
        {draft && (
          <div className="mt-6 rounded-lg border border-accent p-5">
            <p className="font-medium">{draft.href ? "Your message has not been sent yet." : "Not sent: contact by email is not set up yet."}</p>
            <p className="mt-1 text-sm text-muted">{draft.href ? "Send it from your email app. If nothing opened, copy it below." : "You can copy your message and keep it."}</p>
            <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-md bg-bg p-3 font-mono text-xs" tabIndex={0}>{draft.text}</pre>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button variant="secondary" onClick={() => navigator.clipboard.writeText(draft.text).then(() => setCopied("Copied."), () => setCopied("Copy failed. Select the text instead."))}>Copy message</Button>
              <span className="text-sm text-muted">{copied}</span>
            </div>
          </div>
        )}
      </div>
      {BOOKING_URL && <LinkButton href={BOOKING_URL} variant="secondary" className="mt-6">Book a call time</LinkButton>}
    </div>
  );
}
