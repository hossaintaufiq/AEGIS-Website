/** Where the main AEGIS application lives. It is a separate project. */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://frontend-umber-delta-k9ufs6e4u2.vercel.app").replace(/\/$/, "");
export const LOGIN_URL = `${APP_URL}/login`;

/** Public address of this website, used for social link previews. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "";

/** Company details. Each is optional: while empty the site leaves it out or says so. */
export const COMPANY = process.env.NEXT_PUBLIC_COMPANY_NAME || "";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

/** Add a link here only when the page it points to exists. */
export const LEGAL_LINKS: { label: string; href: string }[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
];
