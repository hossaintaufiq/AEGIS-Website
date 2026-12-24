# AEGIS website

The public landing page and documentation. The product is a separate app; "Try demo" and "Sign in" link to its login page.

## Run

    cd frontend
    npm install
    npm run dev

## Deploy on Vercel

Import the repository and set **Root Directory** to `frontend`.
To point the demo links somewhere else, set `NEXT_PUBLIC_APP_URL` and redeploy.
To take access requests, set `NEXT_PUBLIC_CONTACT_EMAIL`.

## Keep in step with the product

`src/config/agents.ts` and `public/screens/` are copies taken from the product.
