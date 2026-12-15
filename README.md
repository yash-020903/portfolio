# Yash Chauhan — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Three.js (hero only) · Lucide icons.
Light / dark / system themes, no flash, fully static (SSG).

## Run

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
npm run check:contrast # WCAG contrast for both themes, read from the real CSS tokens
```

## Update your content (everything lives in `src/content/`)

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, email, links, headline, intro, nav, site URL/SEO description |
| `experience.ts` | Timeline. **Fill in your current company and designation** (marked placeholder) |
| `skills.ts` | Skill groups. "Exploring" is kept separate from established skills |
| `projects.ts` | 7 case studies. Fill `technologies` and `contribution`, then remove the field from `toConfirm` to drop its "To confirm" tag |
| `philosophy.ts` | Philosophy principles and AI interests |

## Before deploying

1. Set `NEXT_PUBLIC_SITE_URL=https://your-domain` (canonical URLs, sitemap, robots, Open Graph and structured data all use it; it defaults to localhost).
2. Contact form: by default it opens the visitor's email app (no backend needed). For direct delivery, set `NEXT_PUBLIC_FORM_ENDPOINT` to a Formspree/Basin/etc. URL.
3. Fill the placeholders above.

## Design system

All tokens (colours, type scale, spacing, radii, shadows, motion, buttons, cards, inputs, focus) are in `src/app/globals.css`. Light and dark are designed separately, not inverted.

## 3D hero

`src/components/hero/`. A static CSS orb renders instantly; the Three.js chrome sculpture is code-split, loaded when the browser is idle, skipped on Save-Data / low-memory / no-WebGL devices, paused when off-screen or the tab is hidden, and shown as a single still frame under reduced motion.
