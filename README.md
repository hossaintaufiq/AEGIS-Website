# AEGIS website

The public landing page and documentation. The product is a separate app; "Try demo" and "Sign in" link to its login page.

## Run

    cd frontend
    npm install
    npm run dev

## Deploy on Vercel

Import the repository and set **Root Directory** to `frontend`.
To point the demo links somewhere else, set `NEXT_PUBLIC_APP_URL` and redeploy.

## Company details

All optional. While one is empty, the site leaves it out or says it is not open yet.

| Variable | Shown as |
| --- | --- |
| `NEXT_PUBLIC_COMPANY_NAME` | "AEGIS by ..." in the footer |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Footer and the Book a call page |
| `NEXT_PUBLIC_BOOKING_URL` | "Pick a time" on the Book a call page |

## Keep in step with the product

`src/config/agents.ts` is a copy taken from the product.
