# Health Facility Institute website rebuild

A ground-up rebuild of [hfi.org](https://hfi.org), the website of the Health Facility Institute (HFI). HFI is a non-profit professional society, founded in 1990, that educates health facility project professionals.

The old site is a six-page WordPress/Divi install. This version is a fast static site with no build step, no database and no plugins.

**Lighthouse, mobile:** Performance 99 · Accessibility 100 · Best Practices 100 · SEO 100.

## What's here

```
site/                   Everything that gets published, and nothing else
  index.html            The whole site: seven views (Home, Symposium, Membership,
                        Corporate members, About, Resources, Contact), styles
                        inline in <head>
  404.html              Not-found page; also redirects old WordPress addresses
                        on hosts that don't read _redirects
  _redirects            Permanent redirects from old hfi.org addresses
                        (Netlify, Cloudflare Pages)
  _headers              Security and caching headers (Netlify, Cloudflare Pages)
  robots.txt, sitemap.xml
  js/site.js            View switching, image preloading, key-date status,
                        contact email composer
  fonts/                Inter, trimmed to the characters and weights the site
                        uses (SIL Open Font License)
  img/                  WebP images, share image (og-image.jpg), browser icons
  docs/                 2027 Call for Papers (PDF/Word), 2026 corporate
                        application, individual application
netlify.toml            Tells Netlify to publish site/
.github/workflows/pages.yml  Publishes the test site to GitHub Pages on every push
scripts/build_staging.py  Builds that test site into dist-staging/
scripts/build_preview.py  Builds the shareable preview into dist-preview/
research/               Scan of the original site: notes, page copy, link check,
                        sponsor roster, full-page screenshots
```

## Running it locally

```bash
python3 -m http.server 8000 --directory site
```

Then open http://localhost:8000. This simple server doesn't serve `404.html` or read `_redirects`; Netlify and Cloudflare Pages do.

## How the site works

- **One page, seven views.**
  - Each `<section data-view>` in `index.html` is a view, and the URL hash picks which one shows: `#symposium`, `#membership`, `#sponsors`, `#about`, `#resources` or `#contact`.
  - A hash that names something inside a view, such as `#dates`, `#apply`, `#corporate`, `#board` or `#regions`, opens that view and scrolls to it.
  - A tiny script in `<head>` picks the view before the first paint, so the wrong content never flashes. If you add a sub-anchor, add it to that script's map too.
  - With JavaScript off, every view shows in order, so all content is always in the HTML for search engines.
- **Built for speed.**
  - Styles are inline, so there's no extra request before first paint.
  - One self-hosted, preloaded font file, trimmed from 73 KB to 29 KB: Latin characters and the punctuation the site uses, weights 400–700, optical size fixed at 24. To add characters (for example Greek or Cyrillic names), rebuild it from Inter with `fontTools`.
  - WebP images at display size, with `srcset` so phones get smaller files.
  - On the home view, the hero photo is requested from `<head>` at high priority. Every other image is lazy.
  - Each photo carries a tiny blurred copy (about 300 bytes) inside the page, so something shows the instant a section opens, even on a slow connection.
  - Once the page is idle, the other sections' main photos load in the background, then their remaining images (skipped when the visitor has Data Saver on).
  - When a visitor points at, focuses or touches a link to another section, that section's main photo jumps to the front of the queue, so it's ready by the time they click.
  - Views switch with a 0.15-second crossfade where the browser supports it, turned off for visitors who prefer reduced motion.
- **Key dates update themselves.** The timeline on the Symposium view marks dates as *Passed* or *Up next* using the visitor's own date. To change dates, edit the `data-date` attributes and the visible text together.
- **Contact form.** Nothing is sent from the page. It composes an email to info@hfi.org that the visitor sends from their own email app, or copies. To receive submissions directly instead, connect the form to a form service (Formspree, Netlify Forms, etc.).
- **Themes.** The site follows the visitor's light or dark system setting. Colours come from the HFI seal: deep navy `#0b1a45`, accent blue `#2a46b8`, gold `#e9bd1c`.
- **Fonts.** Inter (`site/fonts/inter-v2.woff2`), with a metric-matched Arial fallback so text doesn't jump when the font arrives. The font is cached for a year, so give it a new file name whenever it changes.

## Deploying

Publish the `site/` folder. There is no build command.

- **Netlify (recommended).** Connect this repository. `netlify.toml` already sets the publish directory to `site`. Redirects, headers, compression and the 404 page all work automatically.
- **Cloudflare Pages.** Connect this repository, leave the build command empty and set the build output directory to `site`. Redirects, headers, compression and the 404 page all work automatically.
- **GitHub Pages.** This repository already uses Pages for the test site (below). To make Pages the real hfi.org host instead, remove the banner and noindex steps from `scripts/build_staging.py` and add hfi.org as the custom domain under **Settings → Pages**. Pages ignores `_redirects` and `_headers`. Old addresses still redirect, but through `404.html` in the browser rather than as permanent server redirects.

**Pointing hfi.org at the new host.** Whoever manages the hfi.org domain changes only the website records (the `A`/`CNAME` records for `hfi.org` and `www`), following the host's instructions.
- Leave the `MX` records and any `TXT` records for email untouched, or email to info@hfi.org stops.
- Keep the old WordPress hosting until the new site is live and checked.

**If the final address isn't https://hfi.org,** update it in `site/index.html` (canonical link, `og:` tags, structured data), `site/sitemap.xml` and `site/robots.txt`.

## Old hfi.org links

Old addresses keep working, so links in past emails, bookmarks and search results don't break.

| Old address | Goes to |
| --- | --- |
| `/symposiums/` | `/#symposium` |
| `/corporate-members/` | `/#sponsors` |
| `/membership/` | `/#membership` |
| `/board/` | `/#board` |
| `/links/` | `/#resources` |
| `/home/`, `/feed/`, anything else under `/site2024/` | `/` |
| `/wp-sitemap.xml` | `/sitemap.xml` |
| The five documents under `/site2024/wp-content/uploads/…` | The same files in `/docs/` (the 2025 corporate form goes to the 2026 one) |

`_redirects` makes these permanent (301) redirects on Netlify and Cloudflare Pages. `404.html` redirects the same addresses in the browser on any other host. If you change one list, change the other.

## Search and sharing

- One canonical address (`https://hfi.org/`), a sitemap and robots file.
- Structured data for search engines:
  - **HFI as an organization:** name, logo, address, email, founding year.
  - **The 2027 Symposium as an event:** dates, venue and address. This lets Google show it as an event result.
- A 1200×630 share image (`img/og-image.jpg`) with title and description tags, so links posted to LinkedIn, Slack, email or text messages show a proper preview card.

## Audit

Run December 15, 2026, against the finished site on a simulated mid-range phone with slow 4G, the same conditions Google uses for its mobile scores.

| Check | Result |
| --- | --- |
| Lighthouse Performance | 99 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| First content on screen | 0.8 s |
| Largest content on screen | 2.0–2.1 s (Google's "good" limit is 2.5 s) |
| Layout shift | 0 |
| axe-core (WCAG 2.2 AA and best practices) | No violations on any of the 7 views, in light and dark mode, on desktop and phone |

- **Gradient bands:** text there can't be checked automatically, so its contrast was calculated against the lightest point of each gradient. Every colour passes 4.5:1; the lowest is 4.9:1.
- **Fixed during the audit:** the gold step numbers were 4.07:1 on white and are now 6.0:1.
- **Still open:** Lighthouse's remaining notes are about compression and cache lifetimes, which Netlify and Cloudflare Pages provide, plus about 13 KB of styles that belong to views other than the one on screen. That's expected on a single-page site.

## Test site on GitHub Pages

Every push to `main` publishes a test copy at **https://kes30033.github.io/HFI-Project/**, through `.github/workflows/pages.yml`. The test copy:
- carries the "Redesign preview, not the official HFI website" banner;
- tells search engines not to index it, so Google keeps sending people to hfi.org;
- works under the `/HFI-Project/` folder, including the 404 page.
- shows the HFI share image when its link is posted in a message or on social media. The live site points at `https://hfi.org/img/og-image.jpg`, which only exists after launch, so the test copy points at its own copy instead.

One-time setup: in the repository, go to **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**. Then open the **Actions** tab, choose **Deploy test site to GitHub Pages**, and click **Run workflow**, or simply push a change.

Build it locally with `python3 scripts/build_staging.py /HFI-Project`.

## The shareable preview

```bash
python3 scripts/build_preview.py
```

This writes `dist-preview/`, which is the site plus three changes:
- a banner saying it is a redesign preview, not the official site;
- document links pointed at the files currently live on hfi.org (the preview host cannot serve Word or PDF files);
- the title "HFI website redesign".
- the HFI share image as its link-preview picture.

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

**Resources (old "Links" page):** 34 links became 21, grouped by topic. 17 were kept, 4 replaced and 13 removed.
- *Removed because they no longer work (5):* Glossary of Construction Terms (proofrock.com, 404), Center for Community and Economic Development (uwex.edu), Hazardous Material Management System (hmmscommunity.com), Engineering Data Research and Design (global.ihs.com), Free Management Library (redirect loop).
- *Removed as off-topic or vendor-specific (8):* 3D CAD Technology (SOLIDWORKS), GE Healthcare, Health Resources Guide, Bachelor Housing Worldwide Directory, Federal Voting Assistance Program, English to Metric Conversion, Wikipedia, World Time/Date.
- *Replaced with current pages (4):*
  - Navy Instructions & Manuals (navycs.com, unofficial) → Department of the Navy Issuances (secnav.navy.mil/doni)
  - Naval Safety Center → Naval Safety Command
  - Portfolio Planning & Management Division (facilities.health.mil, unreachable) → Military Health System facilities (health.mil)
  - Hospitals & Health Networks magazine (unreachable) → American Hospital Association
- The UFC and DoD Space Planning links now go to WBDG's current pages.

HFI should approve these changes before launch.

## Open questions for HFI

These are tracked in the **HFI website sign-off checklist**, a shared doc with an answer column for each item:
- The agenda, registration link and hotel room block
- Amy Schaap's bio, credentials and term; Jim Reichart's term (listed through 2026); headshots for everyone
- The 2027 Call for Papers document still calls the event the 37th; HFI confirmed the 36th
- Platinum pricing and the 2027 sponsor list
- Approval of the Resources changes and the site text
- A vector seal, larger photos and a newer membership application
- Hosting, domain access, the contact form, and who edits the site after launch
