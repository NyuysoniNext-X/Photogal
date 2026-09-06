# PhotoGal 📸

> A dark, moody photography portfolio built with Angular 22 and powered by Sanity CMS — post from anywhere, display everywhere.

---

## Overview

PhotoGal is a personal photography gallery platform where every shot tells a story. Built with a sleek dark aesthetic, it lets you manage and publish photos remotely through Sanity Studio and displays them beautifully in a categorized, filterable gallery with a full lightbox experience.

---

## Features

-  Dark moody UI with gold accents
-  Category filtering — Nature, Farm, Portraits, Street, Architecture, Abstract
- ️Masonry grid layout with lightbox viewer
-  Featured shots section on the homepage
-  Remote photo publishing via Sanity Studio
-  Real-time content updates — no redeployment needed
-  Dynamic sidebar navigation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 22 |
| CMS | Sanity.io |
| Icons | @ng-icons + Heroicons |
| Styling | Pure CSS with CSS variables |
| Deployment | Netlify / Vercel |

---

## Project Structure

```
PhotoGal/
├── src/
│   └── app/
│       ├── core/
│       │   ├── sidebar/          # Dynamic sidebar navigation
│       │   └── sanity.client.ts  # Sanity client config
│       ├── pages/
│       │   ├── home/             # Hero + featured shots
│       │   ├── gallery/          # Filterable photo grid + lightbox
│       │   └── about/            # About page
│       └── shared/
│           ├── models/           # Photo interface
│           └── services/         # Photo service (Sanity queries)
└── photogal/                     # Sanity Studio
    └── schemaTypes/
        └── photo.ts              # Photo schema
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI
- Sanity account

### Frontend Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/PhotoGal.git
cd PhotoGal

# Install dependencies
npm install

# Start dev server
ng serve
```

### Sanity Studio Setup

```bash
cd photogal
npm install
npm run dev
```

Studio runs at `http://localhost:3333`

### Environment

Create `photogal/.env`:
```
SANITY_STUDIO_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

Update `src/app/core/sanity.client.ts` with your project details:
```typescript
export const sanityClient = createClient({
  projectId: 'your-project-id',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2026-09-06',
});
```

---

## Photo Schema

Each photo in Sanity has:

| Field | Type | Description |
|---|---|---|
| title | string | Photo title |
| image | image | The photo itself |
| caption | text | Optional description |
| category | string | Nature, Farm, Portraits etc |
| featured | boolean | Show on homepage |
| dateTaken | date | When it was taken |

---

## Publishing Photos

1. Open Sanity Studio at `http://localhost:3333`
2. Click **Photo** → **Create**
3. Fill in the title, upload an image, select a category
4. Toggle **Featured** if you want it on the homepage
5. Hit **Publish** — appears on the site instantly

---

## Categories

- 🌿 Nature
- 🌾 Farm & Agriculture
- 👤 Portraits
- 🏙️ Street
- 🏛️ Architecture
- ✨ Abstract

---

## License

MIT — do whatever you want with it.

---

> Built by [oNyx](https://github.com/NyuyoniNext-X) — I build, break and secure things.
