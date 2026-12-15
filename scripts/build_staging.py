#!/usr/bin/env python3
"""Build the GitHub Pages test site into dist-staging/.

The test site is the real site (site/) plus:
  1. the "Redesign preview" banner, so nobody mistakes it for HFI's website;
  2. a noindex tag, so search engines keep sending people to hfi.org;
  3. the 404 page's <base> set to the folder the site is served from
     (for example /HFI-Project/ on GitHub Pages);
  4. the link-preview image and page address pointed at the test site, because
     https://hfi.org/img/og-image.jpg doesn't exist until launch, and apps that
     can't load it show some other picture from the page instead.

Run from the repository root:
  python3 scripts/build_staging.py /HFI-Project https://kes30033.github.io/HFI-Project
The GitHub Actions workflow in .github/workflows/pages.yml runs it on every push.
"""
from pathlib import Path
import shutil
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_preview import BANNER  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
OUT = ROOT / "dist-staging"


def main() -> None:
    base = (sys.argv[1] if len(sys.argv) > 1 else "").rstrip("/") + "/"
    site_url = (sys.argv[2] if len(sys.argv) > 2 else "").rstrip("/")
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SITE, OUT)

    index = OUT / "index.html"
    html = index.read_text(encoding="utf-8")
    html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">', 1)
    if "<body>\n" not in html:
        raise SystemExit("Could not find <body> in index.html")
    html = html.replace("<body>\n", "<body>\n" + BANNER + "\n", 1)
    if site_url:
        for old, new in (
            ('<meta property="og:image" content="https://hfi.org/img/og-image.jpg">',
             f'<meta property="og:image" content="{site_url}/img/og-image.jpg">'),
            ('<meta property="og:url" content="https://hfi.org/">',
             f'<meta property="og:url" content="{site_url}/">'),
        ):
            if old not in html:
                raise SystemExit(f"Could not find {old} in index.html")
            html = html.replace(old, new, 1)
    index.write_text(html, encoding="utf-8")

    page404 = OUT / "404.html"
    text = page404.read_text(encoding="utf-8")
    if '<base href="/">' not in text:
        raise SystemExit('Could not find <base href="/"> in 404.html')
    page404.write_text(text.replace('<base href="/">', f'<base href="{base}">', 1), encoding="utf-8")

    # Only Netlify and Cloudflare Pages read these, and the test site has no old URLs.
    for name in ("_redirects", "_headers", "robots.txt", "sitemap.xml"):
        (OUT / name).unlink(missing_ok=True)
    print(f"Test site built in {OUT} for base {base}")


if __name__ == "__main__":
    main()
