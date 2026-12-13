# hfi.org: site scan & redo brief

Scanned 2026-12-13. Source: https://hfi.org

## 1. What the site is

**Health Facility Institute (HFI)** is a non-profit professional society (501(c)(6)), founded in 1990 and incorporated in Virginia. It runs education for health facility project professionals. That means planners, architects, engineers, equipment planners and construction managers, many of them from the VA, Army, Navy, Air Force and Defense Health Agency.

The site has three jobs:
1. **Promote the annual symposium.** This is the main event: the call for papers, the venue and room booking.
2. **Recruit members.** Individual credentials (FHFI / MHFI / NHFI) and paid corporate sponsorship tiers.
3. **Show credibility.** Sponsor logos, the board and officers, and contacts.

Tagline (from the logo): *"dedicated to the education of health facility project professionals"*

## 2. Tech & structure

| Item | Finding |
|---|---|
| Platform | WordPress + **Divi 4.27.8** theme. WP install lives at `/site2024/` |
| Pages | **6 total**, confirmed against the sitemap and the WP REST API. **No blog posts**, no forms, no embeds |
| Nav | Home · Symposiums · Corporate Members · Membership · Board · Links |
| Footer | The same "Contact Information" block appears on every page |
| Contact | **No contact form.** Every "Email" link goes to `info@hfi.org` (subject: "HFI website inquiry") |
| Documents | Word/PDF downloads hosted in WP uploads, plus one Constant Contact file shown in Office Online viewer |

### Sitemap
```
/                    Home              (modified 2026-11-23)
/symposiums/         Symposiums        (2026-09-18)
/corporate-members/  Corporate Members (2026-11-23)
/membership/         Membership        (2026-02-26)
/board/              Board             (2026-02-26)
/links/              Links             (2024-02-19, untouched in ~3 yrs)
```

## 3. Page-by-page

Full verbatim copy is in `content/*.txt`. Screenshots are in `screenshots/` (desktop at 1440 wide plus mobile).

### Home (`/`)
1. **Hero row (2 columns)**
   - Left: an image slider with 4 slides of conference-room photos and an overlaid text box. The slides are **Mission** (listed twice by mistake), **History** and **Program Management** (the 10 core competencies).
   - Right: sponsor sidebar. **Platinum** (MillerKnoll) and **Diamond** (Baxter, HKS, Stantec, Walsh).
2. **Upcoming event box (bordered, 2 columns)**
   - Left: a black graphic card ("April 25–28, 2027 · 36th Symposium · Clearwater Beach Sheraton Resort on Sand Key · 1160 Gulf Blvd, Clearwater Beach, FL 33767"), a link to Symposiums, a **Call For Papers** button and PDF/Word downloads.
   - Right: a hotel photo linking to Marriott, then "HFI Room Block Reservations: *Coming soon*".
3. **IRS disclosure** in small italics (exemption application copies, $1 first page / 15¢ each additional page, IRS Announcement 99-62).
4. **Dark band: "Levels of Membership"** in 4 columns: Fellow · Member · Nominee · Corporate, each with a "Read More" link to /membership.
5. Footer contact block.

### Symposiums (`/symposiums/`)
- A single hero card on a faded hotel photo with a gold border:
  - SAVE THE DATE! 36th HFI Symposium for Training Healthcare Facility Project Professionals · **April 25–28, 2027**
  - Theme: **"BUILT FOR CHANGE: Flexibility, Technology and Resilience in Healthcare"**
  - Venue: Clearwater Beach Sheraton Resort on Sand Key, 1160 Gulf Boulevard, Clearwater Beach, FL · (727) 595-1611
  - Call for Papers button and PDF/Word downloads
- The same sponsor sidebar as Home, **but stale** (see §5).
- No agenda, registration, pricing, CEU/AIA credit info, or past symposiums.

### Corporate Members (`/corporate-members/`)
- Logos only, grouped in 4 tiers. No company names as text and no links to the companies.
  - **Platinum (1):** MillerKnoll
  - **Diamond (4):** Baxter, HKS, Stantec, Walsh
  - **Gold (30):** Adept Patriot Services, Alesia Architecture, Apogee, Arcadis, CBRE, Chesapeake Planning, Concourse Federal Group, Endeavor Initial Outfitting, FFE, Guidon Design, HDR, IMEG, Introba, Kimball International, Leo A Daly, MBP*, Midmark, NIKA Solutions, Paladin Healthcare, RGS, RLF Architects, Robins & Morton, Royce Construction Services, SS&A, SIOTS, SmithGroup, 2/90 Sign Systems, United Valor Medical, Walter P Moore, Workplace Solutions
  - **Silver (5):** Bodwe Professional Services, ESA South, EwingCole, Forvis Mazars, Mocacom Healthcare Technologies
- The structured version is in `content/corporate-members.json`, with tier, name and logo file for each company.

### Membership (`/membership/`)
- **Individual membership**, three levels:
  - **Fellow (FHFI):** 9 of the 10 competency areas; can hold office.
  - **Member (MHFI):** at least 5 of the 10 areas; can move up to Fellow.
  - **Nominee (NHFI):** open to anyone.
- **The 10 areas of expertise:** Strategic Planning; Space Planning & Programming; Design; Equipment Planning; Equipment Acquisition; Construction Management; A-E Selection Process; Claims Adjudication Principles; Computer Principles & Applications; Transition Planning.
- **How to apply:** download a Word `.doc`, fill it in and email it back. Review takes about 1 month by the Credentials Committee. The certificate and pin are presented at the next symposium.
- **Corporate:** download the Corporate Member Benefits & Application `.docx`. Questions and invoices go by email.
- Sponsor sidebar (stale).

### Board (`/board/`)
- The longest page (about 3,300px). It has "jump to" links, then:
- **Regional Directors (7 regions):**
  - Region 1 – East Coast: Tim Barnes
  - Region 2 – West Coast: *vacant*
  - Region 3 – VA: John Bulick
  - Region 4 – Navy/DHA-FE: LCDR Brendan H. Good
  - Region 5 – Army: CPT Ricky Rodrigues-Cruz
  - Region 6 – Air Force: *vacant*
  - Region 7 – DHA: Debra Mortland
- A US map image showing Regions 1 and 2 (east and west).
- **Board and officers (12 bios)**, plain paragraphs with no photos:
  - Kurt Neubek, Chairman
  - Board members: Mary Ann Haar and Jim Reichart (through 2026), Kenneth Dickerman (through 2028), Jerry Brown (through 2029)
  - Jonathan Sylvie, President/CEO
  - Angela Webster, CFO
  - Chip DeShields, VP Business Development
  - Gary Schindele, Assistant VP Business Development
  - Craig Rowland, VP Educational Programs
  - Patti Rowland, VP Communications & Events
  - Kristy King, Administrative Support

### Links (`/links/`)
- A flat alphabetical list of 34 outside resources, mostly DoD/VA criteria, standards bodies and professional associations. Every link uses `http://`.
- Link check results are in `content/_links-health-check.txt` (summarized in §5).

### Footer (every page)
- Corporate address: 3073 Jones Ferry Road, South Boston, VA 24592 (not monitored daily)
- General information: Kristy King · Finance: Angela Webster · Membership: Chip DeShields. All three "Email" links point to info@hfi.org.

## 4. Current visual design

| Token | Value |
|---|---|
| Header / dark bands | `#333333` charcoal, 104px tall, not sticky |
| Nav links | `#E4B713` gold, 14px uppercase; the current page shows in `#CCCCCC` |
| Body text | `#333333`, Open Sans 14px / 1.7 |
| Links | `#193E99` navy blue |
| Buttons | `#0088CC` (Divi default blue). Inconsistent: white with navy text on Symposiums |
| Font | **Open Sans** only |
| Logo | `logo-HFI.png`, 363×66 **RGB with the #333 background baked in** (no transparency). The seal is gold, blue and white |

Overall look: a 2024 Divi template that looks dated. Logos and photos are mixed sizes. Long text on the Board page. The small italic IRS note sits in the middle of the homepage.

## 5. Problems to fix in the redo

**Content errors and stale info**
- [ ] The Symposiums and Membership sponsor sidebars still show **Page** as a Diamond member. Home and Corporate Members show **Stantec** in that spot.
- [ ] The Membership page says there are "three levels of Corporate Sponsorship (Diamond, Gold and Silver)". **Platinum is missing.**
- [ ] The Home page links the **2025** corporate application `.docx`. The Membership page links the **2026** one.
- [ ] The individual application is `HFI_Application_for_Membership_080219.doc` (from 2019, in the old `.doc` format).
- [ ] The homepage hotel photo alt text says "photo of **The Galt House** hotel", which was a previous venue.
- [ ] The **MBP** logo is labelled "Midmark" (Midmark also appears separately).
- [ ] The "Mission" slide appears twice in the slider.
- [ ] The home page `<title>` is "Health Facility Institute |" with nothing after the bar.
- [ ] Typos in the Patti Rowland bio: "AFHFI,is", "Causality" (should be Casualty), "assistant at for".
- [ ] "Room Block Reservations: Coming soon."

**Links page (34 links)**
- Clearly broken or redirected to a different site:
  - proofrock.com glossary (404)
  - uwex.edu CCED (now goes to the generic wisconsin.edu homepage)
  - hmmscommunity.com (unreachable)
  - global.ihs.com (unreachable; IHS is now part of S&P Global)
  - facilities.health.mil (unreachable)
  - managementhelp.org (redirect error)
  - solidworks.com (unreachable from here)
- Several others returned 403 or 503 (HHS, Joint Commission, PMI, National Academies, Navy sites). Those sites usually block automated checks, so check them by hand before removing them.
- Every link should move to `https://`. Several resources (Bachelor Housing, Federal Voting Assistance, Wikipedia, World Time) look unrelated to HFI's audience.

**UX gaps**
- No registration path for the symposium. The main call to action is "Call for Papers", which opens in an Office Online viewer hosted by Constant Contact.
- No contact form, and every role-specific "Email" link goes to the same info@ address.
- Applying for membership means emailing back a Word form.
- Sponsor logos don't link to the sponsors. That is a missed benefit to sell to sponsors.
- No past symposium archive (35 previous events), no photos or testimonials, and no CEU/AIA credit info, even though the Kristy King bio mentions AIA reporting.
- The Board page is a wall of text: no photos, and you can't expand or collapse bios.
- The region map shows only 2 geographic regions, but the list has 7 (5 of them are military or agency regions, not geographic).
- On mobile, the slider text is cramped and the page is about 4,650px long.
- Accessibility: several logos have empty `alt` text, and the white slider text sits on busy photos.

## 6. Proposed redo: starting point

**Sitemap (suggested)**
```
Home
Symposium        → 2027 event (theme, venue, dates, call for papers, room block, register), past symposiums
Membership       → individual levels and 10 competencies, how to apply, corporate sponsorship tiers and benefits
Sponsors         → tiered logo wall (linked), "become a sponsor" call to action
About            → mission and history, board & officers, regional directors
Resources        → curated, checked links grouped by category
Contact          → form plus role-based contacts and the mailing address
```

**Home page outline**
1. Hero: mission line, then "36th Annual Symposium · Apr 25–28, 2027 · Clearwater Beach, FL", with buttons for Call for Papers and Event details.
2. The three things HFI does: Education · Credentials · Community.
3. Symposium feature card: the "Built for Change" theme, venue photo, key dates.
4. Membership levels (Fellow / Member / Nominee / Corporate), each with credential letters.
5. Sponsor strip: Platinum and Diamond shown large, plus a link to all 40.
6. A history fact strip: founded 1990, 35+ symposiums, 501(c)(6).
7. Footer: contacts, address, IRS disclosure (moved here from the middle of the homepage), quick links.

**Design direction**
- Keep the brand equity: **navy, gold and charcoal**, drawn from the seal and current site. Give the gold a cleaner role as the accent and calls to action.
- Get a **transparent or SVG logo**. The current PNG only works on #333. Ask HFI for the original, or rebuild it from the seal.
- Use a proper type pairing instead of Open Sans alone.
- Show board members as photo cards with bios that expand.

**Open questions for HFI / you**
- Platform: rebuild in WordPress (keeping HFI's ability to edit), or a static site (fast, cheap, but edits need a developer)?
- Is there symposium registration somewhere (Constant Contact? Eventbrite?) that the site should link to or embed?
- Board photos, higher-resolution symposium photos, the logo source file?
- Should the Links page stay at all?

## 7. What's in this folder

```
NOTES.md                         ← this file
content/
  home.txt, symposiums.txt, membership.txt, board.txt, links.txt, corporate-members.txt
  _footer.txt                    ← footer contact block
  corporate-members.json         ← all 40 sponsors: name, tier, logo file
  _links-health-check.txt        ← status of each Links-page URL
assets/
  img/   (48 files)              ← HFI logo, 4 slider photos, hotel images, 40 sponsor logos, region map
  docs/  (5 files)               ← 2027 Call for Papers (PDF + DOCX), corporate application 2025 + 2026, individual application (.doc)
screenshots/                     ← <page>-full.png (1440 desktop) and <page>-mobile.png (390) for all 6 pages
```
