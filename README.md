# AEGIS website

The public marketing site and documentation. The demo is in the application: "Launch Demo" opens its login page. The product is a separate app; "Try demo" and "Sign in" link to its login page.

## Run

    cd frontend
    npm install
    npm run dev

## Deploy on Vercel

Import the repository and set **Root Directory** to `frontend`.
To point the demo links somewhere else, set `NEXT_PUBLIC_APP_URL` and redeploy.

## Settings

All optional. While one is empty, the site leaves it out or says it is not set up.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | The separate AEGIS application |
| `NEXT_PUBLIC_SITE_URL` | This site's address, for social link previews |
| `NEXT_PUBLIC_COMPANY_NAME` | "AEGIS by ..." in the footer |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact form and footer |
| `NEXT_PUBLIC_BOOKING_URL` | Call booking button |

## Edit content

- Plans and prices: `src/config/pricing.ts`
- Team and traction: `src/config/investors.ts`
- Legal links: `src/config/app.ts`
- Documentation: `src/features/docs/articles.ts`

`src/config/agents.ts` is a copy taken from the product.
