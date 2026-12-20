# PhotoGal — Product Requirements Document (PRD)

**Product:** PhotoGal  
**Version:** 0.0.0 (initial release)  
**Status:** Draft — derived from existing codebase  
**Owner / Author:** oNyx  
**Date:** 2026-12-19

---

## 1. Product Overview

PhotoGal is a personal photography portfolio website. It lets a photographer publish, categorize, and showcase photos through a Sanity Studio content backend, and presents them to visitors in a dark, moody, gold-accented gallery with category filtering and a lightbox viewing experience.

The site is split into two parts:

- **Frontend** — an Angular 22 standalone application that consumes photo data via the Sanity HTTP client and renders the public-facing portfolio.
- **CMS** — a Sanity Studio (`photogal/`) where the photographer creates and publishes photo documents. Changes appear on the site instantly (no redeploy required) when the CDN cache is bypassed (`useCdn: false` in the client).

**Tagline (from README):** "A dark, moody photography portfolio built with Angular 22 and powered by Sanity CMS — post from anywhere, display everywhere."

| Version | Date | Changes |
|---------|------|---------|
| 0.1.0 | 2026-12-19 | Added video support (photo + video per item), back-to-top button, improved dark color system with depth layers and accent glow |

---

## 2. Goals & Objectives

|| Goal | Success measure |
||------|-----------------|
|| Give the photographer a single place to publish photos remotely | Photos published in Sanity Studio appear on the live site without code changes |
|| Present work in a visually distinctive dark/moody aesthetic | Consistent CSS variable theming with depth layers, accent glow, and refined contrast across all pages |
|| Let visitors browse photos by category | 6 category filters work and persist via URL route |
|| Provide an immersive photo viewing experience | Lightbox opens on card click with title, caption, and category; videos play with controls |
|| Support both photos and videos per item | Each media item can have a cover image, a video file, or both; videos badge-labeled in grid |
|| Highlight the photographer's best work on the homepage | Featured shots section displays only `featured == true` photos/videos |
|| Tell the photographer's story | About page with bio, stats, gear, and location |
|| Improve long-page navigation | Back-to-top button appears on scroll, smooth-scrolls to top |

---

## 3. User Personas

| Persona | Role | Needs |
|---------|------|-------|
| Photographer (owner) | Content author | Publish/edit photos via Sanity Studio; mark shots as featured; organize by category |
| Site visitor | Audience | Browse gallery, filter by category, view photos full-screen in lightbox, read about the photographer |

---

## 4. Functional Requirements

### FR-1: Photo/Video data model
A media document has: `title` (required string), `image` (optional image with hotspot, used as cover/poster), `video` (optional file: mp4/webm/ogg/quicktime), `caption` (optional text), `category` (required radio: nature/farm/portraits/street/architecture/abstract), `featured` (boolean, default false), `dateTaken` (optional date). At least one of `image` or `video` should be present.

### FR-2: Content publishing
Photos and videos are created, edited, and published in Sanity Studio at `http://localhost:3333` (dev) / Sanity cloud (production). Sanity project ID `f0a1svvy`, dataset `production`.

### FR-3: Frontend data retrieval
The Angular app fetches media from Sanity via GROQ queries through `@sanity/client` (`src/app/core/sanity.client.ts`). Three queries exist:
- `getPhotos()` — all media, ordered by `_createdAt desc`
- `getByCategory(category)` — media filtered by category
- `getFeatured()` — only `featured == true` media

Each result projects `_id, title, caption, category, featured, dateTaken, imageUrl` (cover image asset URL) and `videoUrl` (video asset URL).

### FR-4: Homepage (`/`)
- Hero section with photographer name ("oNyx"), tagline, and two CTAs ("View Gallery", "About Me")
- Featured Shots section — 3-column grid of featured photos/videos; video cards show a poster frame with hover play and a "Video" badge
- Fixed top nav (logo + Gallery / About links)

### FR-5: Gallery (`/gallery` and `/gallery/:category`)
- Category filter buttons (All + 6 categories)
- Masonry-style 3-column grid (`columns: 3`)
- Photos render as lazy-loaded ``; videos render as `<video muted loop playsinline>` with the cover image as poster, playing on hover and a "Video" badge
- Lazy loading + shimmering skeleton placeholders while fetching
- Empty state when a category has no media
- Clicking a card opens a lightbox: images show full-screen; videos show with playback controls
- Active category is reflected in the URL route and highlighted filter button
- `ESC` closes the lightbox

### FR-6: About page (`/about`)
- Photographer portrait + bio
- Stats: "∞ Moments captured", "6 Categories", "1 Eye"
- Gear & Tools section (Camera: GooglePixel 8, Editing: Lightroom/VSCO, Based in: Buea, Cameroon)
- CTA to gallery

### FR-7: Navigation
- Sidebar on non-home routes with main links (Home, Gallery, About) and category links
- Sidebar hidden on the homepage (`showSidebar` signal driven by router `NavigationEnd`)
- Mobile: hamburger menu opens a slide-in sidebar overlay with backdrop
- Wildcard route `**` redirects to home

### FR-8: Styling & theming
- Pure CSS with CSS variables (depth layers, accent system, text hierarchy, borders, shadows, transitions)
- Dark theme: `#0a0a0a` primary background, `#c8a96e` gold accent with glow variants
- Surface elevation cards with hover border and shadow
- Refined focus states, custom scrollbar, page fade-in
- Hero gradient, card hover scales, overlay reveals on hover

### FR-9: Back-to-top button
- Floating button appears after scrolling 300 px down the page
- Smooth-scrolls to top on click; accessible (focus-visible outline, aria-label)

### FR-10: Deployment
Frontend build output targets Netlify / Vercel. Sanity Studio deploys via `sanity deploy`.

---

## 5. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | Initial bundle warning budget 500 kB, error budget 1 MB (Angular build config) |
| Accessibility | Native HTML buttons/anchors, `alt` text on images, keyboard-operable lightbox close, focus-visible outlines, `aria-label` on back-to-top |
| Responsive | Fixed 260 px sidebar; grid adapts via CSS columns (masonry); mobile hamburger + slide-in sidebar |
| SEO | `title` "PhotoGal", viewport meta, favicon |
| Maintainability | Standalone components, TypeScript strict (`noImplicitReturns`, `noFallthroughCasesInSwitch`, etc.), Prettier formatting |
| Content freshness | `useCdn: true` in client by default; set `false` for instant updates at the cost of CDN speed |
| Media | Video served from Sanity asset CDN; poster frame from cover image; hover-play muted/loop |

---

## 6. Out of Scope (v1)

- User accounts / authentication (no login, no admin beyond Sanity Studio)
- Photo upload directly from the frontend (upload happens in Sanity Studio)
- Comments, likes, or social sharing
- E-commerce / print sales
- Search (beyond category filtering)
- Multi-language / i18n
- Backend API of any kind (Sanity is the only data source)

---

## 7. Success Metrics

- Photos published in Sanity appear on site within the CDN TTL (or instantly with `useCdn: false`)
- All 6 categories render without errors
- Lightbox opens/closes correctly for every photo
- Lighthouse performance score > 90 (bundle within budget)

---

## 8. Open Questions (to confirm before v2)

1. Is `useCdn: true` acceptable, or should instant updates be required (`false`)?
2. Any desired image optimization (responsive sizes, blur-ups, WebP) beyond raw asset URL?
3. Desired hosting platform: Netlify, Vercel, or self-hosted?
4. Any analytics (Plausible/Google) to add?
5. Contact form or email link on the About page?
6. Social media links in footer?
7. Should videos autoplay on hover in the grid, or require explicit play? (Currently muted hover-play)
8. Any desired video transcoding / responsive video sizes from Sanity?
