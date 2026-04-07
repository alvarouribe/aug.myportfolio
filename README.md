# Alvaro Uribe — Photography Portfolio

A Next.js recreation of [aug.myportfolio.com](https://aug.myportfolio.com), self-hosted to preserve the photo collection after cancelling the Adobe Portfolio subscription.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · yet-another-react-lightbox

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Download all images from Adobe CDN
> ⚠️ Do this **before** cancelling your Adobe subscription — the CDN URLs stop working after that.

```bash
bash scripts/download-images.sh
```

This downloads **349 images** (13 cover crops + 336 full-resolution gallery photos) into `public/images/`.

Verify the download:
```bash
find public/images -name "*.jpg" | wc -l
# Should print 349
```

### 3. Set up the contact form
The contact form uses [Formspree](https://formspree.io) (free tier available):

1. Sign up at [formspree.io](https://formspree.io) and create a new form
2. Copy your form ID (e.g. `xpwzabcd`)
3. Edit `src/components/ContactForm.tsx` and replace `YOUR_FORM_ID`:
```tsx
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — Header + Footer
│   ├── page.tsx                # Redirects / → /work
│   ├── work/page.tsx           # Home — all 13 gallery covers
│   ├── photography/page.tsx    # Photography index
│   ├── contact/page.tsx        # Contact form
│   └── [slug]/page.tsx         # Individual gallery pages
├── components/
│   ├── Header.tsx              # Logo + nav + mobile hamburger
│   ├── Footer.tsx
│   ├── GalleryGrid.tsx         # 2-column cover grid
│   ├── GalleryCard.tsx         # Cover card with hover overlay
│   ├── PhotoGrid.tsx           # Masonry photo grid + lightbox
│   └── ContactForm.tsx         # Name / Email / Message form
└── data/
    └── galleries.ts            # All gallery + photo data (auto-generated)

public/
└── images/
    ├── covers/                 # 13 × 16:9 cover crops
    └── galleries/              # 13 folders of full-res photos
```

---

## Pages

| Route | Description |
|---|---|
| `/work` | All 13 gallery covers in a 2-column grid |
| `/photography` | Photography index |
| `/[slug]` | Gallery page — hero image + masonry photo grid with lightbox |
| `/contact` | Contact form (Formspree) |

---

## Deploy

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Static export (Cloudflare Pages / GitHub Pages / any host)
```bash
npm run build
# Output is in the .next/ folder (or /out if you add output: 'export' to next.config.ts)
```

To enable full static export, add `output: 'export'` to `next.config.ts`:
```ts
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
};
```

---

## Adding galleries and photos

You only need to touch two things:

### Add a new gallery

1. Drop the images into `public/images/`:
```
public/images/
├── covers/
│   └── my-new-gallery.jpg          ← 16:9 cover image
└── galleries/
    └── my-new-gallery/
        ├── hero.jpg                 ← full-width hero
        ├── photo-1.jpg
        └── photo-2.jpg
```

2. Add an entry to the `galleries` array in `src/data/galleries.ts`:
```ts
{
  slug: 'my-new-gallery',
  title: 'My New Gallery',
  year: 2026,
  coverImageId: '',
  heroImages: ['/images/galleries/my-new-gallery/hero.jpg'],
  photos: [
    { id: 'photo-1', src: '/images/galleries/my-new-gallery/photo-1.jpg' },
    { id: 'photo-2', src: '/images/galleries/my-new-gallery/photo-2.jpg' },
  ],
},
```

Next.js will automatically add the cover card to `/work` and create the `/my-new-gallery` page.

### Add photos to an existing gallery

1. Drop the `.jpg` into `public/images/galleries/<slug>/`
2. Add the entry to the gallery's `photos: []` array in `galleries.ts`:
```ts
{ id: 'photo-3', src: '/images/galleries/my-new-gallery/photo-3.jpg' },
```

---

## Gallery data

All gallery and photo data lives in `src/data/galleries.ts` (auto-generated from `gallery_data.json`).
The raw scraped data is in `gallery_data.json` at the project root.

---

## Adding galleries or photos

You only need to touch two things:

### Add a new gallery

1. Add the cover image (16:9) and photo files:
```
public/images/
├── covers/
│   └── my-new-gallery.jpg          ← 16:9 cover image
└── galleries/
    └── my-new-gallery/
        ├── hero.jpg                 ← full-width hero image
        ├── photo-1.jpg
        └── photo-2.jpg
```

2. Add an entry to the `galleries` array in `src/data/galleries.ts`:
```ts
{
  slug: 'my-new-gallery',
  title: 'My New Gallery',
  year: 2026,
  coverImageId: '',
  heroImages: ['/images/galleries/my-new-gallery/hero.jpg'],
  photos: [
    { id: 'photo-1', src: '/images/galleries/my-new-gallery/photo-1.jpg' },
    { id: 'photo-2', src: '/images/galleries/my-new-gallery/photo-2.jpg' },
  ],
},
```

Next.js will automatically show the new cover on `/work` and create the `/my-new-gallery` page.

### Add photos to an existing gallery

1. Drop the `.jpg` file into `public/images/galleries/<slug>/`
2. Add the entry to the gallery's `photos: []` array in `src/data/galleries.ts`:
```ts
{ id: 'my-new-photo', src: '/images/galleries/existing-gallery/my-new-photo.jpg' },
```
