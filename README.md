# Spartan Grappling Academy

[View the website concept](https://carinasylvester.github.io/spartan-grappling-academy/)

**Your place on the mat.** An independent design study for a Brazilian Jiu-Jitsu academy in Springtown, Texas. Explore the programs, filter the sample timetable, or follow a pair of training partners from white belt to black.

This portfolio project is unaffiliated with the academy. For current classes and enrollment, contact [Spartan Grappling Academy](https://spartanspringtown.com/) directly. The community image is from the academy. Other training scenes are AI-generated illustrations. See [the asset inventory](ASSETS.md) for credits.

## Preview and build

Use Node 22.13 or later in the 22.x series. From the project root run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Run `npm test` for timetable tests, `npm run build` for type checking and a static build, then `npm run preview` to serve `dist/`. Vite uses a relative base for GitHub Pages project paths. Serve the build over HTTP. The published build lives in `docs/` with a `.nojekyll` file.

## Before any official use

- **Confirm the current timetable.** All 18 recurring listings match the five expanded Event Details on [the official site](https://spartanspringtown.com/schedule) as checked December 31, 2026. The [academy Facebook page](https://www.facebook.com/springtownspartans) and [Instagram profile](https://www.instagram.com/spartanfitspringtown/) show a different plan from January 4, 2027. The December 23 Facebook post shows kids at 5:15, adult MMA and kickboxing at 6, adult Jiu-Jitsu at 7 on Monday through Thursday, and Friday wrestling and competition classes. Do not treat the concept as live booking information. The site uses the requested website program set and times, with regular classes skipped on December 31 and January 1 for the announced holiday break. The break notice expires automatically. Reconcile the program list, age groups and FAQs with the owner.
- Confirm rights and consent to use the genuine group photo, particularly for minors. Review the redrawn mark and replace any campaign concepts the academy would like reshot. See [the inventory](ASSETS.md).
- Verify business details and confirm equipment, booking and pricing guidance directly. The current copy makes no offer. No reviews, ratings or coach credentials are asserted.
- The site includes a noindex meta tag. The code and demo are public. On official approval remove that tag from `index.html`, set the canonical URL, og:url and an absolute public og:image URL for the final domain, then rebuild.

## Editing

- **Schedule and programs** live in `src/data.ts`. Use ISO weekday numbers 1–5 and 24-hour HH:mm times in America/Chicago. Keep sessions sorted, with unique start times per day. Edit the shared kids helper for repeating classes. Set program to `private` to exclude an entry from the next public session and downloads. Add any closures as YYYY-MM-DD strings in suspendedDates. Keep a session for each filter, or update the filter list in `src/training.tsx` when retiring or adding a program. Update affected FAQ copy in `src/main.tsx` and schedule test expectations.
- **Time and downloads** in `src/time.ts` resolve the next future occurrence of each weekly class using the offset at the session date. Each ICS is a single event in UTC. The grid represents the repeating week and the dialog gives the actual next date. There is no booking system.
- **Contact** values in `src/data.ts` populate phone and map links, calendar, footer and build-time structured data. Update both phone formats. If moving or renaming, also review the wordmark, hardcoded editorial text, metadata and local road map.
- **Photos** live in `public/photos`. Replace a file and its 800px -sm variant together, keeping the same crop and filename. Hero and journey are single optimized files. For program photos, also update the matching 96px-wide WebP in `src/previews/` (keep each below 4 KB so Vite inlines it). Update alt text and responsive widths in `src/ui.tsx`. The rank graphic uses one photographic base with CSS tinting. If replacing that base, align the stripe panel in `src/style.css`. Review typography, crop and interactions again at phone and desktop widths.
- **Publishing** uses GitHub Pages from the main branch and the `/docs` directory. To update the demo, run `npm run build`, refresh `docs/` from `dist/`, retain `.nojekyll` and push the changes. The manual workflow is an alternative for a future switch to GitHub Actions as the Pages source.
