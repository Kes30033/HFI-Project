# Health Facility Institute website rebuild

A ground-up rebuild of [hfi.org](https://hfi.org), the website of the Health Facility Institute (HFI). HFI is a non-profit professional society, founded in 1990, that educates health facility project professionals.

The old site is a six-page WordPress/Divi install. This version is a fast static site with no build step, no database and no plugins.

## What's here

```
index.html              The whole site: seven views (Home, Symposium, Membership,
                        Corporate members, About, Resources, Contact), with all
                        styles inline in <head>
js/site.js              View switching, image preloading, key-date status,
                        contact email composer
fonts/                  Inter variable font, latin subset (SIL Open Font License)
img/                    WebP images: HFI seal, symposium photos (480 and 850 px
                        wide), region map, 40 sponsor logos
docs/                   Current downloads: 2027 Call for Papers (PDF/Word),
                        2026 corporate application, individual application
scripts/build_preview.py  Builds the shareable preview into dist-preview/
research/               Scan of the original site: notes, page copy, link check,
                        sponsor roster, full-page screenshots
```

## Running it locally

From the repository root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How the site works

- **One page, seven views.** Each `<section data-view>` in `index.html` is a view, and the URL hash picks which one shows: `#symposium`, `#membership`, `#sponsors`, `#about`, `#resources` or `#contact`. A hash that names something inside a view, such as `#dates`, `#apply`, `#corporate`, `#board` or `#regions`, opens that view and scrolls to it. A tiny script in `<head>` picks the view before the first paint, so the page never flashes the wrong content. If you add a sub-anchor, add it to that script's map too. With JavaScript off, every view simply shows in order, so all content is always in the HTML for search engines.
- **Built for speed.**
  - Styles are inline, so there's no extra request before first paint.
  - One self-hosted, preloaded font file (73 KB).
  - WebP images at display size, with `srcset` so phones get smaller files.
  - Only the home hero photo loads eagerly. Every other image is lazy, and the other views' images are fetched in the background once the page is idle (skipped when the visitor has Data Saver on).
  - Views switch with a short crossfade where the browser supports it, turned off for visitors who prefer reduced motion.
  - Measured on a throttled phone connection (slow 4G, 4× CPU slowdown): fully loaded in 1.3 s, down from 7.7 s on the first version; 392 KB instead of 1.47 MB; no layout shift.
- **Key dates update themselves.** The timeline on the Symposium view marks dates as *Passed* or *Up next* using the visitor's own date. To change dates, edit the `data-date` attributes and the visible text together.
- **Contact form.** Nothing is sent from the page. It composes an email to info@hfi.org that the visitor sends from their own email app, or copies. To receive submissions directly instead, connect the form to a form service (Formspree, Netlify Forms, etc.) or a small backend.
- **Themes.** The site follows the visitor's light or dark system setting. Colours come from the HFI seal: deep navy `#0b1a45`, accent blue `#2a46b8`, gold `#e9bd1c`.
- **Fonts.** Inter, self-hosted from `fonts/`, with a metric-matched Arial fallback so text doesn't jump when the font arrives.

## Deploying

Any static host works: GitHub Pages, Netlify, Cloudflare Pages, or HFI's existing hosting. Upload `index.html`, `fonts/`, `js/`, `img/` and `docs/`. Turn on gzip or brotli compression and long cache lifetimes for `fonts/` and `img/`.

## The shareable preview

```bash
python3 scripts/build_preview.py
```

This writes `dist-preview/`, which is the production site plus three changes:
- a banner saying it is a redesign preview, not the official site;
- document links pointed at the files currently live on hfi.org (the preview host cannot serve Word or PDF files);
- the title "HFI website redesign".

`dist-preview/` is git-ignored.

## What changed from the old site

**Structure**
- Six WordPress pages became seven focused views. A new **Contact** view replaces the repeated footer list, and **About** now holds the mission, history, board and regional directors.
- The image slider (which showed "Mission" twice) is gone. The mission, history and competencies now appear as plain text.

**New content**, all taken from HFI's own documents:
- A **key dates timeline** for the 2027 symposium, from the Call for Papers.
- **Guidelines for selected speakers**, from the Call for Papers.
- **Corporate tier pricing and benefits** (Silver $3,000, Gold $5,000, Diamond $10,000), from the 2026 corporate application.
- **Application steps** for individual and corporate membership.
- A **credential ladder** graphic: Fellow needs 9 of 10 competency areas, Member 5 of 10, Nominee no minimum.

**Fixes**
- Every page now shows the same sponsor list. The old Symposium and Membership pages still showed Page as a Diamond member instead of Stantec.
- The Membership page now lists all four corporate tiers. The old copy left out Platinum.
- One current corporate application (2026). The Home page used to link the 2025 form.
- The MBP logo is labelled MBP. It was labelled "Midmark".
- The hotel photo's alt text no longer names The Galt House, a previous venue.
- Typos fixed in the Patti Rowland bio ("Causality" is now "casualty"). Some "Read more" text was tightened.
- Every logo and photo has alt text, every link uses `https://`, and the seal is a transparent image instead of a PNG with a dark background baked in.

**Resources (old "Links" page)**: 34 links became 21, grouped by topic.
- *Removed as dead, or redirecting somewhere unrelated:* Glossary of Construction Terms (proofrock.com, 404), Center for Community and Economic Development (uwex.edu), Hazardous Material Management System (hmmscommunity.com), Engineering Data Research and Design (global.ihs.com), Free Management Library (redirect loop), Portfolio Planning & Management Division (facilities.health.mil, unreachable).
- *Replaced:*
  - Navy Instructions & Manuals (navycs.com, unofficial) → Department of the Navy Issuances (secnav.navy.mil/doni)
  - Naval Safety Center → Naval Safety Command
  - PPMD → Military Health System facilities (health.mil)
  - Hospitals & Health Networks magazine (unreachable) → American Hospital Association
  - The UFC and DoD Space Planning links now go to WBDG's current pages.
- *Removed as off-topic or vendor-specific:* 3D CAD Technology (SOLIDWORKS), GE Healthcare, Health Resources Guide, Bachelor Housing Worldwide Directory, Federal Voting Assistance Program, English to Metric Conversion, Wikipedia, World Time/Date.

HFI should approve these removals before launch.

## Open questions for HFI

1. **36th or 37th Symposium?** The old website says the April 2027 event is the 36th. The 2027 Call for Papers says 37th. The new site says "2027 Symposium" until this is confirmed.
2. **Call for Papers deadline.** The document says "Monday, November 24th, 2026", but November 24, 2026 is a Tuesday.
3. **Platinum corporate membership.** It isn't in the 2026 corporate application, so the site shows "By arrangement". Price and benefits are needed.
4. **Hotel room block link.** Still "coming soon".
5. **Symposium registration link** and the published agenda (planned for December 11, 2026).
6. **Board photos.** Initials are shown as placeholders.
7. **Individual membership application.** The current file is a 2019 `.doc`. A refreshed `.docx` or PDF would be better.
8. **Sponsor website links.** Logos aren't linked. Linking them would be an added benefit to offer sponsors.
9. **Past symposiums.** An archive of themes, locations and photos would add depth.
10. **Region 2 (West Coast) and Region 6 (Air Force)** are vacant. Should the site invite volunteers?
11. **Contact email routing.** Every role currently uses info@hfi.org. Should the site keep that, or list role-specific addresses?
