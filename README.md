# KUKSI STUDIO — website

Multipage website of KUKSI STUDIO, an independent digital studio in Kazakhstan.
Slogan: **Turning Ideas Into Digital Reality.**

Telegram: [@kuksihub](https://t.me/kuksihub) · Email: [delfinvitamin@gmail.com](mailto:delfinvitamin@gmail.com)

## Stack

- React 19 + TypeScript
- Vite 8
- React Router 7
- Framer Motion
- Lucide icons
- Custom CSS with design tokens (no UI kit)

## Commands

```bash
npm install          # install dependencies
npm run dev          # dev server on http://localhost:3000
npm run build        # typecheck + production build to dist/
npm run preview      # preview the production build on http://localhost:4173
npm run typecheck    # TypeScript only
npm run assets       # regenerate og-cover.png, apple-touch-icon.png and favicon.ico
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About the studio |
| `/portfolio` | Portfolio grid |
| `/portfolio/gymnasium-10` | Gymnasium #10 case study |
| `/portfolio/shafran` | SHAFRAN case study |
| `/portfolio/irbis` | IRBIS case study |
| `/services` | All eight services |
| `/process` | Six-stage development process |
| `/contact` | Contacts, request form and full FAQ |
| `/404` and any unknown path | Not found page |

All routes work on direct open and refresh. The Cloudflare Worker in `worker/index.js` serves the Vite build and falls back to `index.html` for client-side routes.

## Project structure

```text
public/                    favicon, logo, fonts, robots.txt, sitemap.xml, og-cover.png
scripts/generate-assets.mjs  raster brand assets from SVG
src/
  assets/images/projects/  real project screenshots (drop-in)
  components/              Header, Footer, Navigation, LanguageSwitcher, ProjectCard,
                           ServiceCard, ContactCard, Button, Modal, FAQ, ScrollToTop, ...
  config/site.ts           contacts, site URL, contact endpoint
  data/                    projects, services, navigation, process, FAQ, FAQ list
  hooks/                   useLockBodyScroll
  i18n/I18nProvider.tsx    RU / KZ / EN, persisted in localStorage
  locales/                 ru.json, kk.json, en.json (identical key sets)
  pages/                   Home, About, Portfolio, ProjectDetails, Services, Process,
                           Contact, NotFound
  styles/                  variables.css, global.css, animations.css
  types/content.ts         shared content IDs and types
  utils/                   clipboard, contact submit, scroll helpers, class names
  App.tsx, main.tsx
worker/index.js            Cloudflare Worker entry for Sites
sites.manifest.json        Sites deploy manifest
```

## Content rules

- Contacts are stored once in `src/config/site.ts`. Do not add details that were not provided.
- No invented clients, awards, testimonials, performance metrics or team members.
- The home-page "numbers" are verifiable facts about the site itself: 3 projects, 8 services, 3 languages, 1 founder.
- The case studies do not list a technology stack because it was not confirmed by the client.

## Real project screenshots

The project folders are ready:

```text
src/assets/images/projects/gymnasium-10/
src/assets/images/projects/shafran/
src/assets/images/projects/irbis/
```

Put real screenshots there (`.webp`, `.avif`, `.png`, `.jpg`, `.jpeg`).
Files are sorted by name. The first file becomes the cover, the other files become the gallery.
Rebuild after adding files. Vite picks them up automatically.

Until then the site shows a typographic cover labelled as a preview and empty gallery slots with an honest note. No invented screenshots are used.

Recommended: 1600–1920 px wide, WebP or AVIF, under 300 KB per file.

## Contact form

The form validates fields on the client and only reports success after a real delivery response.

The primary channel is the site Worker (`POST /api/lead`). It saves the request in the D1 `leads` table and sends a Telegram message to the owner. It needs no third-party form service and no key in the browser. The form reports success only after the Worker answers `{"ok": true}`.

FormSubmit (https://formsubmit.co) was removed as the primary channel: its endpoint now answers with a Cloudflare challenge (HTTP 403), so browser requests fail.

- Optional override: `VITE_CONTACT_ENDPOINT`, a custom URL that accepts `POST` JSON. It is tried only when the Worker is absent.
- Optional: **Web3Forms** (https://web3forms.com). Create a key for `delfinvitamin@gmail.com`, save it as the build variable `VITE_WEB3FORMS_KEY` (Freebuff: Settings → Project settings → Secrets) and rebuild. It is tried only when the Worker is absent.
- When the Worker is not configured and no optional channel is set, submit shows a clear message: form delivery is not connected yet. The text stays in the fields, and direct contact buttons are shown. No fake success.
Payload of the request (for `/api/lead` and a custom endpoint):

```json
{
  "name": "Client name",
  "company": "Company",
  "contact": "Telegram / phone / email",
  "projectType": "ui-ux-design",
  "budget": "standard",
  "message": "Project description",
  "website": ""
}
```

`website` is a honeypot field. For Web3Forms it is sent as `botcheck`. A custom endpoint must return HTTP 2xx on success.

A service page button opens `/contact?service=<id>` and preselects that service in the form.
The header button «Обсудить проект» is shown on every page at all screen sizes and opens `/contact`.
The form also shows a one-click Telegram link next to the submit button.

### Telegram alert and D1 storage

The form calls `POST /api/lead` on the site Worker. The Worker stores the lead in D1 and sends the request to Telegram through a bot.

1. Create a bot with @BotFather and copy its token.
2. Send any message to the bot, then find the chat ID (for example with @userinfobot).
3. Save two Worker secrets in Sites → Secrets: `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
4. Deploy the site again.

If Telegram fails but the lead is saved in D1, the Worker still answers `ok: true` (with `telegram: false`). Without the secrets the endpoint returns 503 and the form shows "sending unavailable". Without the D1 binding the lead is only sent to Telegram.

The Worker also rewrites Open Graph / Twitter meta tags per route (`ROUTE_META` in `worker/index.js`), because messengers do not run JavaScript. Project previews use `public/og-gymnasium-10.jpg`, `public/og-shafran.jpg` and `public/og-irbis.jpg` (1200×630); the default is `public/og-cover.png`. Update `ROUTE_META` when page titles or descriptions change.

## Analytics

Yandex Metrica is connected through the optional build variable `VITE_YM_COUNTER_ID`. Register a counter at metrica.yandex.com, copy its numeric ID, save it in Freebuff under Settings → Project settings → Secrets and rebuild. SPA route changes are sent as `hit` events (`src/components/Analytics/Analytics.tsx`). Without the variable no analytics script loads.

## Services prices

The services page shows average market prices in KZT (Kazakhstan, 2026) as a guide. Texts live in `services.hero.priceNote` and `services.items.<id>.price` in all three locales. Update them when the studio sets its own prices.

## Languages

- Russian, Kazakh and English, switchable with `RU / KZ / EN`.
- The choice is saved in `localStorage` under `kuksi-studio-locale`.
- First visit uses the browser language when it is one of the three; otherwise Russian.
- All interface strings live in `src/locales/*.json`. Service names and the main hero headline stay in English by design (they are brand terms from the brief).

## SEO and accessibility

- Unique title, meta description, canonical, Open Graph and Twitter card per page via `Seo`.
- `public/sitemap.xml` and `public/robots.txt`.
- Semantic `header`, `nav`, `main`, `section`, `article`, `footer`; one `h1` per page.
- Skip link, visible focus rings, labelled form fields, `aria-invalid` and error text, accessible accordion and modal with focus trap and Escape.
- Lazy-loaded images with width/height attributes, `loading="lazy"`, `decoding="async"`; project cover can load eagerly.
- Reduced-motion support in CSS and Framer Motion.
- `prefers-reduced-motion` users get a much shorter intro loader.

## Deploy on Freebuff Sites

The site is hosted with the Sites feature (Cloudflare). Build first, then deploy with a manifest:

```bash
npm run build
```

Manifest: `sites.manifest.json` (entrypoint `worker/index.js`, assets `dist`, SPA fallback). The site ID lives in `site.json`, not in `.freebuff/project-id`.

Current URLs:

- Preview: https://kuksi-studio-49r8v1-preview.freebuff.site
- Production: https://kuksi-studio-49r8v1.freebuff.site

If the Sites URL changes, update `SITE_URL` in `src/config/site.ts`, `public/sitemap.xml` and `public/robots.txt`.

## Deploy on GitHub Pages

The GitHub Pages copy is static. It lives at https://guusibb658bsb.github.io/kuksi-studio/ (repo `kuksi-studio`, public).

- Workflow: `.github/workflows/deploy.yml`. On every push to `main` it builds with `VITE_BASE_PATH=/kuksi-studio/`, `VITE_SITE_URL=https://guusibb658bsb.github.io/kuksi-studio` and `VITE_CONTACT_ENDPOINT=https://kuksi-studio-49r8v1.freebuff.site/api/lead`, then publishes `dist` with GitHub Pages.
- `npm run build:pages` runs the ESM build and `scripts/pages-postbuild.mjs`: copies `index.html` to `404.html` (deep links like `/contact`), adds `.nojekyll`, rewrites `sitemap.xml` and `robots.txt` to the Pages URL.
- React Router gets its `basename` from `import.meta.env.BASE_URL` (`src/main.tsx`).
- The contact form on Pages posts to the Worker of the Freebuff production site. The Worker allows the origin `https://guusibb658bsb.github.io` (`EXTRA_ORIGINS` in `worker/index.js`) and answers CORS preflight. Leads still go to D1 and Telegram.
- Per-route Open Graph meta in HTML is done by the Worker only. On Pages, messengers see the default `index.html` tags; the browser title and meta update through `Seo` after load.
- The repo must be public (free GitHub Pages) and Pages must use source GitHub Actions (Settings → Pages → Source). If the repo is named `guusibb658bsb.github.io`, change `VITE_BASE_PATH` to `/` and `VITE_SITE_URL` to `https://guusibb658bsb.github.io` in the workflow.

## Design system

| Token | Value |
| --- | --- |
| Background | `#0B0D10` |
| Secondary background | `#11151B` |
| Cards | `#171B22` |
| Primary text | `#F5F3EE` |
| Secondary text | `#A9ADB5` |
| Gold | `#D9B46B` |
| Light gold | `#F0D18F` |

Fonts are self-hosted in `public/fonts`: Cormorant Garamond (display, editorial italic accents) and Manrope (interface and body). Both include Cyrillic and Latin subsets.

## Updates — December 2026 (round 2)

- **Solo positioning.** All three locales, `index.html` and Worker meta now present KUKSI STUDIO as an independent web developer and designer — not a team or studio.
- **More cases.** Portfolio is ready for new projects: add images to `src/assets/images/projects/<slug>/`, a `ProjectMeta` entry in `src/data/projects.ts` and texts in the locales. No new case was invented without real materials.
- **Theme.** Light/dark toggle in the header (`src/theme/ThemeProvider.tsx`, `src/styles/theme.css`). The choice is saved in `localStorage` as `kuksi-studio-theme`; default is dark. `index.html` applies it before first paint.
- **Pricing on the home page.** Three packages with guide prices in KZT (`home.pricing` in the locales); average market prices for Kazakhstan, 2026.
- **Blog.** `/blog` and `/blog/:slug` pages (`src/data/blog.ts`, `src/pages/Blog`, `src/pages/BlogPost`), two articles in RU/EN/KK. Worker `ROUTE_META`, `sitemap.xml` and navigation include the blog routes.
- **Code splitting.** `vite.config.ts` splits the bundle into `react-vendor`, `motion`, `icons`, `locales` and page chunks.
- **Micro-animations.** Hero glow drift, cover image zoom on hover, primary button shine and eyebrow line growth (`src/styles/animations.css`). They respect `prefers-reduced-motion`.
- **Lead backup in D1.** `POST /api/lead` stores each lead in the `leads` table (D1 binding `DB`, created on demand) before sending the Telegram alert. Storage errors never block delivery. The response includes `stored: true|false`. Production and preview have separate D1 databases.
