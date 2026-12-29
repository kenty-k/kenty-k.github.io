# Changelog

## 0.1.1 — 2026-12-29

- Published at https://kenty-k.github.io/ (GitHub Pages via Actions).
- Profile photo added (cropped copy without metadata); the build now rejects images carrying EXIF.

- Public URL set to `https://kenty-k.github.io/`; e-mail, LinkedIn and GitHub links added.
- NTIRE 2024 Image Shadow Removal Challenge Report published (was a draft).
- Lab name added to the education entry; page-number difference between CVF and IEEE documented.

## 0.1.0 — 2026-12-29

First complete version.

- Bilingual (EN/JA) single-page site with light/dark themes: hero with original burst-super-resolution
  concept illustration, about, research interests, publications, Orimiru showcase, experience, exploring,
  beyond research, contact.
- Quick Profile card page (`/card/`), vCard download, Web Share / copy-link.
- Content collections with schema validation and draft flags; site URL and contact links in config files,
  empty values hidden automatically.
- CVPR Workshops 2025 (NTIRE) paper verified against CVF Open Access and arXiv and listed.
- SEO: per-page title/description, canonical, hreflang, Open Graph image, Twitter card, Person JSON-LD,
  sitemap, robots.txt (all URL-dependent output is skipped until a public URL is configured).
- Local QR generator (SVG + PNG) that refuses non-final URLs.
- Tests: 20 unit tests, 27 end-to-end tests × 8 browser/viewport projects; build verifier for drafts,
  placeholders and privacy.
- GitHub Actions workflows for CI and GitHub Pages deployment (not yet used — nothing has been pushed).
