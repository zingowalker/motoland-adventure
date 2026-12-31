# Motoland Adventure — shared tour pages

This is a separate refactored copy of the project supplied as `motoland-adventure.zip`.
The original ZIP is unchanged. The site's current Next.js 14.2.30 and dependency
lockfile have been retained.

## Start locally

1. Extract the new ZIP into a new folder (do not overwrite the original project while testing).
2. Open the extracted `motoland-adventure` folder in VS Code.
3. In its terminal run `npm ci`, then `npm run dev`.
4. Open the following local pages:
   - http://localhost:3000/tours/7-day-ladakh-motorcycle-tour
   - http://localhost:3000/tours/11-day-ladakh-motorcycle-tour
5. Stop the dev server, then run `npx tsc --noEmit` and `npm run build`.
6. Only after verifying locally, copy the revised source to your own Git working tree,
   removing the superseded files listed below. Review the Git diff before committing
   and deploying to Hostinger. Do not blindly copy the new files on top of the old routing folders.

The ZIP intentionally excludes dependencies, build output, Git history and environment
files. Keep any private environment settings locally; do not commit or upload them.

## File structure

```text
app/
  components/
    tours/
      TourDetail.tsx         # single full tour page, same classes and sections
      ItineraryExplorer.tsx  # existing tab interface
      TourMapLoader.tsx      # client-side dynamic import (SSR disabled)
      TourRouteMap.tsx       # existing Leaflet UI, per-tour stops and route
      tour.css               # original tour CSS, variable CTA image
      route-map.css          # original map CSS
  data/
    tours/
      types.ts              # common tour data contract
      index.ts              # registry
      ladakh-7-day.ts       # original seven-day copy, route, package and FAQs
      ladakh-11-day.ts      # draft eleven-day data
  tours/
    [slug]/
      page.tsx              # static generation + per-tour metadata; Next.js 14 params
  sitemap.ts               # published tour URLs
  robots.ts
public/                    # untouched, all original assets
```

## What is preserved

- All public asset files and paths, including every image and logo.
- Root layout, global CSS, header, footer, homepage, about pages and contact page.
- Seven-day tour title, description, detailed itinerary, inclusions, exclusions,
  FAQ, support text, layout section order, image, original map stop coordinates,
  map styling, route and map tile providers.
- Original dependency versions and package lockfile.

The only change to tour.css is making the final CTA background photo configurable
with the original seven-day photo as its fallback. Each page uses its own hero
image for that background.

## What changed

- Completed the previously unfinished tour refactor, moved the working itinerary
  and CSS into the shared components folder, and removed duplicate partial code.
- Registered both existing tour slugs under a single dynamic page. The seven-day
  URL remains identical.
- Removed the old `app/tours/7-day-ladakh-motorcycle-tour/` directory after moving
  the working implementation. Remove it from the destination Git checkout as
  well, otherwise its static page will shadow the shared slug route.
- Removed unused `app/components/TourMapLoader.tsx` and empty placeholder tour
  components (TourHero, TourOverview, TourItinerary, TourHighlights, and the
  space-prefixed TourBooking file).
- Map loader passes the active tour's serializable data to Leaflet; route
  requests are cancelled on unmount or change. Empty stop arrays do not render an
  invalid map.
- Every tour enquiry link now pre-fills the existing contact form using its exact
  option label. The tour WhatsApp link includes the Indian country code already
  used on the contact page.
- Seven-day canonical, Open Graph URL and sitemap use the `www` metadataBase
  already configured in the root layout. Check that this matches your live
  preferred hostname. Draft tours are excluded from sitemap and marked noindex.
  Other global SEO metadata and SEO assets were not rewritten.

## Eleven-day tour — pending your final itinerary

The draft route text comes from your existing homepage: Leh – Zanskar – Keylong –
Tso Moriri – Hanle – Umling La – Leh. It uses the existing
`/images/uminglabiketour.png` photo, rather than inventing new files or replacing
any assets. The 11 days / 10 nights, Himalayan 450 and group/private assumptions
come from the draft data already supplied in your project; confirm before publishing.

The detailed itinerary, mileage, inclusions, exclusions, support, FAQs and map
coordinates await your confirmed details. These blank sections have safe fallback
states and no fake day-by-day route is displayed. The page can be visited for
preview, but is intentionally noindex and omitted from the sitemap.

When ready:
1. Complete `app/data/tours/ladakh-11-day.ts`, giving each day a two-digit day
   string, title, route, distance, description and activities.
2. Add map stops in actual riding order as `{ name, position: [latitude, longitude] }`.
   Repeat stops if the ride returns to them; the route service needs the actual order.
3. Confirm metadata, accommodations, package terms, FAQs, support and riding
   assumptions. Use the existing image or an approved tour-specific image.
4. Change `status: "draft"` to `status: "published"` only after confirming the
   itinerary and actual roads. The page will then become indexable and be included
   in the sitemap. Run the production build again.

For future tours, create one additional typed data object and import/register it
in `app/data/tours/index.ts`. The shared page, map, CSS and metadata logic will be
reused automatically.

## Deployment notes

- Keep the current live version until local review is complete.
- The public OSRM service and OpenStreetMap tiles remain external dependencies.
  Verify actual route geometry, access, seasonal closures and service availability
  before deploying. The seven-day original sequence was deliberately preserved;
  its return legs should be checked against the itinerary.
- The user-provided lockfile pins Next.js 14.2.30; npm emitted a security-related
  deprecation warning for it. Plan a separate tested dependency update before
  production deployment, rather than changing the framework during this refactor.
- Existing unrelated missing pages/placeholder links (including the 12-day tour,
  /tours listing, and some footer links) remain outside this refactor.

