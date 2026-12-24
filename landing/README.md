# AEGIS landing page

Single-page marketing site. Separate from the multi-page site in `../frontend`.

```bash
nvm use          # Node 20.9 or newer
npm install
npm run dev      # http://localhost:3000
```

- Copy, colors and links: `src/config/site.ts`
- 3D simulation: `src/components/inside/` (copied from `../frontend`; changes there do not carry over)
- Favicon colors are set separately in `src/app/icon.svg`
- Vercel: set the project's Root Directory to `landing`
