# AEGIS website

The public website and documentation for **AEGIS**: AI agents investigate suspicious activity, and a named person makes the consequential decision.

> **AI investigates. Humans decide.**

This repository is the website only. The product is a separate application, and every "Demo" button here opens its sign-in page. AEGIS is in development, and the demo runs on simulated data.

![Home page](docs/screenshots/home.png)

## Contents

- [Quick start](#quick-start)
- [Pages](#pages)
- [Inside AEGIS, the 3D explanation](#inside-aegis-the-3d-explanation)
- [Settings](#settings)
- [Editing content](#editing-content)
- [Project structure](#project-structure)
- [Checks](#checks)
- [Deploying](#deploying)
- [Writing rules](#writing-rules)

## Quick start

You need Node.js 20.9 or newer.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are needed.

## Pages

| Route | What it covers |
| --- | --- |
| `/` | Overview of the platform |
| `/platform` | What the platform does, stage by stage |
| `/how-it-works` | From signal to recorded decision |
| `/solutions` | Interactive 3D explanation, a case study and industry scenarios |
| `/security` | How decisions are controlled and recorded |
| `/pricing` | Plans |
| `/docs` | Searchable documentation |
| `/investors` | Information for investors |
| `/contact` | Contact and booking |
| `/demo` | Redirects to the application's sign-in |

## Inside AEGIS, the 3D explanation

![Solutions page](docs/screenshots/solutions.png)

`/solutions` shows a miniature business with five areas: the business, suspicious activity, AI investigation, human approval and the record. Visitors pick a stage or play a walkthrough, which waits at approval until they choose Approve or Reject. It is a labelled simulation and touches no real system.

It is built to degrade safely:

- The 3D scene loads only when needed and pauses off screen.
- Without WebGL, a drawn isometric diagram takes its place, and all text and controls still work.
- With reduced motion turned on, the scene holds still and redraws only on changes.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, three.js with React Three Fiber and Drei, Playwright and axe-core.

## Settings

All are optional. While one is empty, the site leaves that item out or says it is not set up. Put them in `frontend/.env.local`, which git ignores.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Address of the AEGIS application, where demo buttons lead |
| `NEXT_PUBLIC_SITE_URL` | This site's address, for social link previews |
| `NEXT_PUBLIC_COMPANY_NAME` | "AEGIS by ..." in the footer |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact form and footer |
| `NEXT_PUBLIC_BOOKING_URL` | Call booking button |

These are read at build time, so rebuild after changing one.

## Editing content

Paths are relative to `frontend/`.

| To change | Edit |
| --- | --- |
| Plans and prices | `src/config/pricing.ts` |
| Team and traction | `src/config/investors.ts` |
| Legal links | `src/config/app.ts` |
| Documentation articles | `src/features/docs/articles.ts` |
| Industry scenarios | `src/features/solutions/segments.ts` |
| Walkthrough stage text | `src/features/solutions/world/stages.ts` |
| Colors and base styles | `src/app/globals.css` |

`src/config/agents.ts` is a copy taken from the product.

## Project structure

```
frontend/
  e2e/            end-to-end tests
  src/
    app/          routes, one folder per page
    components/   header, footer, buttons, layout and the home page's 3D core
    config/       settings and editable content
    features/     page-specific code (home, solutions, docs, contact)
    lib/          small helpers
```

## Checks

Run these in `frontend/` before opening a pull request.

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

The end-to-end tests run against the production build, so build first. They use an installed copy of Google Chrome and port 3102. They cover accessibility, screen widths, links, menus, demo buttons, the contact form, documentation search and the Solutions interactions.

The production build does not report every React warning. Also open changed pages with `npm run dev` and check that the Next.js overlay shows no issues.

## Deploying

The site is set up for Vercel. Import the repository, set **Root Directory** to `frontend` and add any settings from the table above.

## Writing rules

Keep the site truthful:

- Label simulations and fictional examples.
- Describe industries as intended uses, not as customers.
- Do not state customers, results, certifications, integrations or prices that do not exist.
