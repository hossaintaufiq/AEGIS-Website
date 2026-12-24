/** Where the product lives. Set NEXT_PUBLIC_APP_URL in Vercel to point somewhere else. */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://frontend-umber-delta-k9ufs6e4u2.vercel.app").replace(/\/$/, "");

export const LOGIN_URL = `${APP_URL}/login`;

/** Address for access requests. Set NEXT_PUBLIC_CONTACT_EMAIL; while it is empty the page says requests are not open. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
