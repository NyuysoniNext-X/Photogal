# PhotoGal — Software Requirements Specification (SRS)

**Product:** PhotoGal  
**Version:** 0.1.0  
**Status:** Draft — derived from existing codebase  
**Date:** 2026-12-19  
**Reference:** PRD.md (companion document)

---

## 1. Introduction

### 1.1 Purpose
This document specifies the software requirements for PhotoGal, a personal photography portfolio website. It is derived from the existing Angular 22 + Sanity.io codebase located at `C:\Users\Owner\Desktop\Photogal`.

### 1.2 Scope
PhotoGal consists of:
- A public Angular frontend (single-page application) served from `src/`.
- A Sanity Studio content management backend located in `photogal/`.

The frontend consumes photo documents from Sanity via GROQ queries and renders a categorized, filterable photo gallery with a lightbox viewer, a featured-shots homepage, and an about page.

### 1.3 Definitions, Acronyms, Abbreviations

| Term | Meaning |
|------|---------|
| SPA | Single-Page Application (Angular frontend) |
| GROQ | Sanity's Graph-Relational Object Query language |
| CMS | Content Management System (Sanity Studio) |
| CDN | Content Delivery Network (Sanity asset/image delivery) |
| SRS | Software Requirements Specification |
| PRD | Product Requirements Document |

---

## 2. Overall Description

### 2.1 Product Functions
1. **Photo/video publishing** — author creates/edits media documents in Sanity Studio; each item can have a cover image, a video file, or both.
2. **Media listing** — frontend lists all media or media of a given category.
3. **Featured display** — homepage shows media flagged `featured == true`.
4. **Lightbox viewing** — visitor opens a selected item in an overlay viewer with metadata; videos play with controls.
5. **Hover-play** — video cards in the grid play muted/loop on hover with the cover image as poster.
6. **Navigation** — sidebar + top nav route between Home, Gallery, About, and category views; mobile hamburger with slide-in sidebar.
7. **Back-to-top** — floating button appears on scroll, smooth-scrolls to top.

### 2.2 User Classes & Characteristics

|| User class | Characteristics |
||------------|-----------------|
|| Photographer (author) | Uses Sanity Studio; technical enough to manage a Sanity project; no auth on frontend |
|| Site visitor | Browses anonymously; expects fast image/video loading and responsive layout |

### 2.3 Operating Environment
- Frontend: Node.js 18+, Angular CLI, modern evergreen browser
- CMS: Sanity Studio (React-based), runs at `localhost:3333` in dev; deployed via Sanity cloud
- Hosting target: Netlify / Vercel (static frontend)
- Data: Sanity project `f0a1svvy`, dataset `production`

### 2.4 Design & Implementation Constraints
- Angular 22 standalone components (no NgModules)
- TypeScript strict mode (`noImplicitReturns`, `noFallthroughCasesInSwitch`, `noPropertyAccessFromIndexSignature`, etc.)
- Pure CSS with CSS variables; no CSS framework
- Bundle budget: initial 500 kB warning / 1 MB error
- Images loaded directly from Sanity asset URLs (no image proxy/optimization layer)

### 2.5 Assumptions & Dependencies
- Sanity project `f0a1svvy` exists and is accessible
- Sanity Studio schema includes the `photo` document type (see `photogal/schemaTypes/photo.ts`)
- `@sanity/client` configured with project ID and dataset
- Visitor has network access to Sanity CDN for image assets

---

## 3. External Interface Requirements

### 3.1 User Interfaces
All UI is custom CSS; design tokens live in `src/styles.css` (depth layers `--bg-primary`/`--bg-secondary`/`--bg-card`/`--bg-surface`, accent system `--accent`/`--accent-glow`/`--accent-hover`, text hierarchy `--text-primary`/`--text-secondary`/`--text-muted`, borders `--border`/`--border-hover`, shadows `--shadow-sm`/`--shadow-md`/`--shadow-lg`/`--shadow-accent`).

|| Screen | Key elements |
||--------|--------------|
|| Home (`/`) | Hero (name, tagline, CTAs), Featured Shots 3-col grid (photo + video), top nav |
|| Gallery (`/gallery`, `/gallery/:category`) | Filter buttons, 3-col masonry grid, lightbox overlay, skeleton loaders, video hover-play |
|| About (`/about`) | Portrait, bio, stats, gear/tools, CTA |
|| Sidebar (non-home routes) | Logo, main links, category links, footer; mobile slide-in overlay |
|| Back-to-top | Floating button, appears after 300 px scroll, smooth-scroll |

### 3.2 Hardware Interfaces
None beyond standard client device (keyboard, mouse/touch, screen).

### 3.3 Software Interfaces

| Interface | Detail |
|-----------|--------|
|| `@sanity/client` v8.5 | `createClient({ projectId: 'f0a1svvy', dataset: 'production', useCdn: true, apiVersion: '2024-01-01' })` |
|| Sanity HTTP API | GROQ `*[...]` queries projected to `_id, title, caption, category, featured, dateTaken, imageUrl`, `videoUrl` |
|| `@ng-icons/core` + `@ng-icons/heroicons` | Icon rendering in sidebar and back-to-top |
|| Angular Router | Routes: ``, `gallery`, `gallery/:category`, `about`, `**` redirect |
|| Angular HttpClient | Provided via `provideHttpClient()` in `app.config.ts` |
|| BackToTop component | `src/app/shared/components/back-to-top/back-to-top.ts` — standalone, scroll-listener, smooth-scroll |

### 3.4 Communications Interfaces
- Frontend → Sanity API: HTTPS REST/GROQ fetch calls
- No WebSockets, no GraphQL, no custom backend

---

## 4. Functional Requirements

|| ID | Requirement |
||----|-------------|
|| **FR-1** | The system shall store each media item as a Sanity document with fields: `title` (string, required), `image` (image, optional, hotspot enabled, cover/poster), `video` (file, optional: mp4/webm/ogg/quicktime), `caption` (text, optional), `category` (string radio: nature/farm/portraits/street/architecture/abstract, required), `featured` (boolean, default false), `dateTaken` (date, optional). |
|| **FR-2** | The author shall create, edit, and publish photos and videos via Sanity Studio (`photogal/`). |
|| **FR-3** | The frontend shall fetch all media ordered by `_createdAt desc` via `PhotoService.getPhotos()`. |
|| **FR-4** | The frontend shall fetch media of a specific category via `PhotoService.getByCategory(category)`. |
|| **FR-5** | The frontend shall fetch featured media (`featured == true`) via `PhotoService.getFeatured()`. |
|| **FR-6** | Each fetched media item shall expose: `_id, title, caption, category, featured, dateTaken, imageUrl` (from `image.asset->url`), `videoUrl` (from `video.asset->url`). |
|| **FR-7** | The Home page shall render a hero section and a Featured Shots grid of featured photos/videos; video cards show a poster frame with hover play and a "Video" badge. |
|| **FR-8** | Clicking a featured card shall navigate to `/gallery/:category`. |
|| **FR-9** | The Gallery page shall render a filter button for "All" plus all 6 categories, and a 3-column masonry grid of media. |
|| **FR-10** | Selecting a category filter shall navigate to `/gallery/:category` and update the active filter state. |
|| **FR-11** | The Gallery page shall show an empty state when a category has no media. |
|| **FR-12** | Clicking a media card shall open a lightbox: images show full-screen; videos show with playback controls (`controls`, muted, autoplay). Clicking the close button, backdrop, or pressing `ESC` shall close it. |
|| **FR-13** | Video cards in the grid shall play muted/loop on hover with the cover image as poster; non-hovered videos pause. |
|| **FR-14** | The About page shall render the photographer portrait, bio, stats, gear/tools, and a "View My Work" CTA. |
|| **FR-15** | A sidebar shall render on non-home routes with main links (Home, Gallery, About) and category links; hidden on the homepage. Mobile: hamburger menu opens a slide-in sidebar overlay with backdrop. |
|| **FR-16** | Any unknown route shall redirect to Home. |
|| **FR-17** | Images shall use `loading="lazy"` in the gallery grid. |
|| **FR-18** | A back-to-top button shall appear after scrolling 300 px and smooth-scroll to top on click; accessible with `aria-label` and focus-visible outline. |
|| **FR-19** | Styling shall use CSS variables with depth layers (`--bg-primary`/`--bg-secondary`/`--bg-card`/`--bg-surface`), accent system (`--accent`/`--accent-glow`/`--accent-hover`), text hierarchy, borders, shadows, and transitions. |
|| **FR-20** | Loading states shall use shimmering skeleton cards instead of static text. |

---

## 5. Non-Functional Requirements

|| ID | Requirement |
||----|-------------|
|| **NFR-1** | Performance: initial bundle ≤ 500 kB warning / ≤ 1 MB error (Angular production budgets). |
|| **NFR-2** | Accessibility: semantic HTML buttons/anchors, `alt` attributes on all `img`, keyboard-dismissible lightbox, focus-visible outlines, `aria-label` on back-to-top. |
|| **NFR-3** | Responsiveness: fixed 260 px sidebar; CSS `columns` masonry grid; mobile-friendly touch targets; mobile hamburger + slide-in sidebar. |
|| **NFR-4** | Maintainability: standalone components, TypeScript strict, Prettier-formatted, documented CSS variables. |
|| **NFR-5** | Content freshness: `useCdn: true` by default; set `false` in `sanity.client.ts` for instant (uncached) updates. |
|| **NFR-6** | Deployment: frontend statically built via `ng build`; Sanity Studio via `sanity deploy`. |
|| **NFR-7** | Media: video served from Sanity asset CDN; poster frame from cover image; hover-play muted/loop; no video transcoding layer. |

---

## 6. Data Requirements

### 6.1 Photo/Video entity (Sanity document)

```text
photo {
  _id: string
  title: string (required)
  image: image { asset -> url } (optional, hotspot, cover/poster)
  video: file { asset -> url } (optional: mp4/webm/ogg/quicktime)
  caption: text (optional)
  category: 'nature' | 'farm' | 'portraits' | 'street' | 'architecture' | 'abstract' (required)
  featured: boolean (default false)
  dateTaken: date (optional)
}
```

### 6.2 Frontend TypeScript interface (`src/app/shared/models/photo.interface.ts`)

```typescript
export interface Photo {
  _id: string;
  title: string;
  caption?: string;
  category: 'nature' | 'farm' | 'portraits' | 'street' | 'architecture' | 'abstract';
  featured: boolean;
  dateTaken?: string;
  imageUrl?: string;
  videoUrl?: string;
}
```

### 6.3 Data flow
Sanity Studio (author publishes) → Sanity API → `@sanity.client` GROQ fetch → `PhotoService` → Angular component → DOM

---

## 7. System Architecture

```
┌─────────────────┐      HTTPS/GROQ       ┌──────────────────┐
│  Sanity Studio  │ ◄───────────────────► │   Sanity API     │
│  (photogal/)    │      (authoring)      │  (project f0a1sv │
└─────────────────┘                       │  vy, dataset     │
                                          │  production)     │
                                          └────────┬─────────┘
                                                   │ HTTPS
                                                   ▼
┌─────────────────┐      GROQ fetch       ┌──────────────────┐
│   Angular SPA   │ ◄───────────────────► │  PhotoService    │
│  (src/app)      │   (@sanity/client)    │  + sanityClient  │
└────────┬────────┘                       └──────────────────┘
         │ Home / Gallery / About
         ▼
   Browser (visitor)
```

### 7.1 Key files
| File | Role |
|------|------|
| `src/main.ts` | Bootstrap `App` with `appConfig` |
|| `src/app/app.ts` / `app.html` / `app.css` | Root shell: sidebar toggle + router outlet + back-to-top |
|| `src/app/app.routes.ts` | Route definitions |
|| `src/app/core/sanity.client.ts` | Sanity HTTP client (project `f0a1svvy`) |
|| `src/app/shared/services/photo.service.ts` | GROQ queries: `getPhotos`, `getByCategory`, `getFeatured` |
|| `src/app/shared/models/photo.interface.ts` | `Photo` TypeScript interface |
|| `src/app/shared/components/back-to-top/back-to-top.ts` | Floating back-to-top button with scroll listener |
|| `src/app/pages/home/*` | Homepage hero + featured grid (photo + video) |
|| `src/app/pages/gallery/*` | Filterable grid + lightbox + skeleton loaders |
|| `src/app/pages/about/*` | About page |
|| `src/app/core/sidebar/*` | Navigation sidebar (mobile-aware) |
|| `photogal/sanity.config.ts` | Sanity Studio config |
|| `photogal/schemaTypes/photo.ts` | Photo/Video document schema |
|| `src/styles.css` | Global design tokens: depth layers, accent system, text hierarchy, borders, shadows, transitions |

---

## 8. Appendices

### Appendix A — Source inventory
Frontend (`src/`): `main.ts`, `styles.css`, `app.{ts,html,css,config.ts,routes.ts,spec.ts}`, `core/`, `pages/{home,gallery,about}/`, `shared/{models,services,components/back-to-top}/`.
CMS (`photogal/`): `sanity.config.ts`, `sanity.cli.ts`, `schemaTypes/{index,photo}.ts`, `package.json` (Sanity v6.22, React 19).

### Appendix B — Tech stack
|| Layer | Technology |
||-------|------------|
|| Frontend framework | Angular 22 (standalone components) |
|| Language | TypeScript ~6.0 |
|| Styling | Pure CSS + CSS variables (depth layers, accent system, shadows, transitions) |
|| Icons | `@ng-icons/core` + `@ng-icons/heroicons` |
|| CMS / data | Sanity.io v6.22 + `@sanity/client` v8.5 |
|| Testing | Vitest + jsdom |
|| Build | Angular CLI `ng build` / `ng serve` |
|| Hosting target | Netlify / Vercel |

### Appendix C — Categories
Nature, Farm & Agriculture, Portraits, Street, Architecture, Abstract

### Appendix D — Media formats
Images: Sanity image asset (hotspot, cover/poster). Video: Sanity file asset (mp4, webm, ogg, quicktime), served via asset CDN.

### Appendix E — Known gaps / future work
- Image optimization (responsive sizes, blur-up, WebP)
- Video transcoding / responsive video sizes from Sanity
- Analytics integration
- Contact mechanism on About page
- Authentication beyond Sanity Studio
- Search beyond category filtering
