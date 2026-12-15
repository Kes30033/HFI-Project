#!/usr/bin/env python3
"""Build a shareable preview of the site into dist-preview/.

The preview differs from the production site in three ways:
  1. A banner says it is a redesign preview, not the official HFI site.
  2. Document links point at the files currently live on hfi.org, because the
     preview host cannot serve Word or PDF files.
  3. The page title reads "HFI website redesign".
  4. Its link-preview picture is the HFI share image (img/og-image.jpg).

Run from the repository root:  python3 scripts/build_preview.py
"""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
OUT = ROOT / "dist-preview"
LIVE = "https://hfi.org/site2024/wp-content/uploads/"
DOCS = {
    "docs/2027-HFI-Call-for-Papers.pdf": LIVE + "2026/09/2027-HFI-Call-for-Papers.pdf",
    "docs/2027-HFI-Call-for-Papers.docx": LIVE + "2026/09/2027-HFI-Call-for-Papers.docx",
    "docs/Corporate-Member-Benefits-and-Application-Form-2026.docx": LIVE + "2026/02/Corporate-Member-Benefits-and-Application-Form-2026.docx",
    "docs/HFI_Application_for_Membership_080219.doc": LIVE + "2024/02/HFI_Application_for_Membership_080219.doc",
}
TITLE = "HFI website redesign"
SEARCH = (
    "A redesign preview of a professional society's website for health facility project professionals. "
    "Visitors read about the annual symposium and its key dates, membership levels and corporate sponsorship tiers, "
    "the board, curated resources and contact details. Royal blue and gold bands with conference photos, "
    "sponsor logo grids and a credential ladder graphic; a nonprofit association or membership organization site."
)
BANNER = (
    '<div style="background:#e9bd1c;color:#0b1a45;padding:10px max(5vw,16px);'
    "font:600 14px/1.4 Inter,system-ui,sans-serif;text-align:center\">"
    "Redesign preview, not the official Health Facility Institute website. "
    'The current site is <a href="https://hfi.org" style="color:#0b1a45">hfi.org</a>.</div>'
)


def main() -> None:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    for d in ("fonts", "js", "img"):
        shutil.copytree(SITE / d, OUT / d)
    html = (SITE / "index.html").read_text(encoding="utf-8")
    for local, live in DOCS.items():
        if f'href="{local}"' not in html:
            raise SystemExit(f"Expected link not found: {local}")
        html = html.replace(f'href="{local}"', f'href="{live}"')
    html = html.replace(
        "<title>Health Facility Institute</title>",
        f'<title>{TITLE}</title>\n<link rel="artifact-thumbnail" href="img/og-image.jpg">\n<meta name="claude:search" content="{SEARCH}">',
        1,
    )
    html = html.replace("<body>\n", "<body>\n" + BANNER + "\n", 1)
    (OUT / "index.html").write_text(html, encoding="utf-8")
    print(f"Preview built in {OUT}")


if __name__ == "__main__":
    main()
