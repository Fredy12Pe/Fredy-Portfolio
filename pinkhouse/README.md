# Pink House Nail Spa — website preview

A standalone static site (Next.js + Tailwind, static export). It lives inside the portfolio repo
only so it can be served at **fredydesign.com/pinkhouse**. It shares no code with the portfolio.

## Run it

```bash
cd pinkhouse
npm install
npm run dev        # http://localhost:3100/pinkhouse
```

## Edit the content

| What | File |
|---|---|
| Name, phone, address, hours, socials, map links, rating, **BOOKING_URL**, request form flag, footer credit | `config/site.ts` |
| Services and prices (`price: null` shows a **Price TBD** badge) | `data/services.ts` |
| Reviews (`placeholder: true` shows a badge) | `data/reviews.ts` |
| Gallery photos and alt text | `data/gallery.ts` |
| All page copy (add `es.ts` / `ko.ts` for other languages) | `content/en.ts` |
| Logo (flip `USE_LOGO_IMAGE` once `public/images/logo.png` exists) | `components/Badge.tsx` |

Photos go in `public/images/` (`hero.jpg`, `gallery-01.jpg`…`gallery-12.jpg`, `salon-interior.jpg`,
`find-us-1.jpg`…`find-us-3.jpg`, `parking.jpg`). Until they exist, labeled pink placeholders show.

## Before launch
- Confirm hours, prices, booking method; replace placeholder reviews.
- Get the owner's OK to use their photos and logo.
- Check the map pin in `config/site.ts` and update the rating count.
- Remove `robots: { index: false }` in `app/layout.tsx` (the preview is kept out of search on purpose).
- Test the JSON-LD at https://search.google.com/test/rich-results.

## Deploy

**At fredydesign.com/pinkhouse (current setup):**
```bash
cd pinkhouse && npm run export:portfolio
```
This builds and copies `out/` into `../public/pinkhouse`. Commit that folder and deploy the portfolio as usual.
A rewrite in the portfolio's `next.config.ts` maps `/pinkhouse` to its `index.html`.

**On its own domain (e.g. Vercel):** remove `basePath` (and the `/pinkhouse` prefixes in `BASE`
constants, `metadata`, and `SITE.url`), then import this folder as a Vercel project with root directory `pinkhouse`.
