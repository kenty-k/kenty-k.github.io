# Kento Kawai — personal website

Personal website of Kento Kawai (河合 健斗), AI & Robotics Research Engineer: profile, research,
independent projects (Orimiru) and a phone-first Quick Profile for business-card QR codes.
English and Japanese, light and dark, fully static.

This is a personal website. The views and projects presented here are Kento's own and do not represent his employer.

## Quick start

```bash
bash scripts/setup-node.sh                 # installs Node into .tools/ (project-local, nothing global)
export PATH=$PWD/.tools/node/bin:$PATH
npm ci
npm run dev                                # http://localhost:4321
```

## Pages

| URL                                 | What                                                                                                  |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `/`                                 | sends the visitor to `/ja/` or `/en/` (saved choice → browser language → English)                     |
| `/en/`, `/ja/`                      | home: hero, about, research & publications, projects, experience, exploring, beyond research, contact |
| `/card/` → `/en/card/`, `/ja/card/` | Quick Profile (the QR-code destination)                                                               |
| `/downloads/kento-kawai.vcf`        | contact card generated from `src/config/profile.ts`                                                   |
| `/404.html`                         | not-found page (both languages)                                                                       |

## Everyday tasks

| I want to…                | Do this                                             |
| ------------------------- | --------------------------------------------------- |
| add contact links / photo | edit `src/config/profile.ts`                        |
| set the public URL        | edit `src/config/site.config.json`                  |
| add a paper               | add one file to `src/content/publications/`         |
| add a project or demo     | add or edit a file in `src/content/projects/`       |
| generate QR codes         | `npm run generate:qr` (after the public URL is set) |
| publish                   | see `docs/DEPLOYMENT.md`                            |

Step-by-step instructions with examples: [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md).
What is still needed from Kento: [`docs/MISSING_INFO.md`](docs/MISSING_INFO.md).

## Commands

`npm run dev` · `build` · `preview` · `lint` · `check` · `test` · `test:e2e` · `screenshots` · `generate:qr`
— described in [`AGENTS.md`](AGENTS.md).

## Stack

Astro 7, TypeScript, Tailwind CSS 4, Markdown content collections, Vitest, Playwright, GitHub Pages.
No backend, database, analytics or third-party requests; fonts (Inter, Noto Sans JP — SIL OFL 1.1) are self-hosted.

## Licence

Text, images and design © Kento Kawai, all rights reserved, unless noted otherwise. Third-party material is
credited where it appears (the Orimiru screenshot shows a CC0 photo from Wikimedia Commons).
