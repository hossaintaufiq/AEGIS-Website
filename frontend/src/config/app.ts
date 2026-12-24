/** Where the product lives. Set NEXT_PUBLIC_APP_URL in Vercel to point somewhere else. */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://frontend-umber-delta-k9ufs6e4u2.vercel.app").replace(/\/$/, "");

export const LOGIN_URL = `${APP_URL}/login`;

/** Company details. Each one is optional: while it is empty the site leaves it out or says so. */
export const COMPANY = process.env.NEXT_PUBLIC_COMPANY_NAME || "";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";
