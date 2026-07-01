# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Run from the **repo root** (`E:\Rssfms\`):

```bash
# Install all workspace dependencies
npm install

# Start frontend dev server (port 3000) + PocketBase (port 8090)
npm run dev

# Build frontend only (outputs to dist/apps/web)
npm run build

# Lint frontend
npm run lint

# Start PocketBase only (production mode)
npm run start
```

Run from `apps/web/` for frontend-only work:

```bash
npx vite           # dev server
npx vite build     # build — NOTE: uses --outDir ../../dist/apps/web by default
npx eslint . --quiet
```

**Hostinger deployment build command** (avoids the monorepo `--outDir` flag):
```bash
npm run build --workspace=apps/web
# Output goes to: dist/apps/web
```

PocketBase admin UI is at `http://localhost:8090/_/` when running locally.

## Architecture

### Monorepo structure
- `apps/web/` — Vite + React 18 SPA (the public website + admin panel)
- `apps/pocketbase/` — Pre-compiled PocketBase binary with migrations/hooks
- `deploy/` — nginx config, systemd service, deploy script, VPS setup README
- `.github/workflows/deploy.yml` — GitHub Actions SSH deploy (targets VPS, branch `master`)

### Frontend (`apps/web/src/`)

**Routing** — React Router v7, all routes defined in `App.jsx`. SPA with no SSR; nginx must serve `index.html` as fallback for all unknown paths.

**Page types:**
- Public pages: `pages/*.jsx` (Home, About, Services, Industries, Gallery, Blog, Contact)
- Individual service pages: `pages/Housekeeping|Security|PestControl|Staffing|TechnicalMaintenance|PayrollManagement Page.jsx`
- Location-specific variants: `pages/services/locations/*LocationPage.jsx` — each service × location combination
- Blog posts: `pages/blog/*BlogPage.jsx` — one file per post
- Admin panel: `pages/admin/Admin*.jsx` — protected by `AdminAuthProvider` + `AdminProtectedRoute`
- Legal pages: `pages/Privacy|TermsAndConditions|CookiePolicy|DisclaimerPage.jsx`

**Static data** — content is stored in flat JS files, not fetched from PocketBase at runtime currently:
- `src/data/services.js` — service definitions with `heroImage`, `overviewImage`, CDN URLs
- `src/data/blogPosts.js` — blog post metadata with `featuredImage` CDN URLs
- `src/data/locationServices.js` — per-location service content

**PocketBase client** — `src/lib/pocketbaseClient.js` connects to `/hcgi/platform` (relative URL). On VPS this is reverse-proxied by nginx; locally it hits `localhost:8090` via Vite's server config.

**Authentication** — `src/contexts/AdminAuthContext.jsx` wraps PocketBase auth. `AdminProtectedRoute` gates all `/admin/*` routes.

**Styling** — Tailwind CSS v3 with custom CSS variables for the design system (defined in `src/index.css`). Key tokens: `--deep-navy`, `--emerald-green`, `--dark-slate`, `--light-gray`, `--borders`, `--white`. Font families: `Poppins` (headings), `Inter` (body). Custom utility classes: `container-custom`, `section-spacing`, `hover-lift`, `shadow-soft`, `animate-marquee`.

**Images** — All AI-generated images are served from `https://d8j0ntlcm91z4.cloudfront.net/` (Higgsfield CDN). Client logos are in `apps/web/public/clients/*.webp` and served as `/clients/*.webp`.

**SEO** — `react-helmet-async` for per-page meta tags. Schema.org JSON-LD injected globally in `App.jsx` (organization + localBusiness) and per-page in individual page components. Helper functions in `src/utils/schemas.js` and `src/utils/seo.js`.

**Components of note:**
- `ClientsMarquee.jsx` — infinite CSS marquee (`animate-marquee` from tailwind.config.js keyframes)
- `IndustryCard.jsx` — accepts either `image` (full photo) or `icon` (Lucide icon); renders photo if both provided
- `ImageGallery.jsx` — 9-item masonry-style gallery
- `FloatingWhatsApp.jsx` — WhatsApp CTA using phone `919652097695`

### Deployment

**Live site:** `https://rssfms.com` hosted on Hostinger Node.js Web App, auto-deploys from `github.com/pranrozx/rssfms-website` on `master` branch push.

**Hostinger build settings:**
- Root directory: `./`
- Install: `npm install`
- Build: `npm run build --workspace=apps/web`
- Output: `dist/apps/web`

**Contact:** `support@rssfms.com`, `+91 9652097695`
