# Agent guide — Kento Kawai personal website

Single source of rules for every coding agent (Claude Code, Codex, …). `CLAUDE.md` only imports this file.

## What this is

The personal website of Kento Kawai (河合 健斗), AI & Robotics Research Engineer. A long-lived personal
asset, independent of any company: self-introduction at networking events (business-card QR → `/card/`),
contact with researchers and business owners, future job search abroad, and a home for the independent
project **Orimiru**. A visitor should understand within ten seconds who he is, what he does, what he has
built and how to reach him.

## Hard rules

1. **Nothing invented.** No dates, degrees, titles, awards, papers, metrics, testimonials, photos, URLs or
   e-mail addresses that Kento has not provided or that are not verified against a primary source.
   Unknown → leave the field empty (it is hidden automatically) and list it in `docs/MISSING_INFO.md`.
2. **Personal ≠ employer.** The employer appears as career history only. No company logo, e-mail address,
   images, internal projects, code, data or results. Never present personal work as company work, or the
   company as endorsing it. Views are marked as personal. Keep the footer disclaimer.
3. **No inflated titles**: not CEO, not "Founder of a company", not serial entrepreneur. Orimiru is an
   independent personal project.
4. **Privacy**: no home address, phone number, birthday, employer contact details, EXIF location.
   No analytics, trackers or third-party requests (fonts are self-hosted). No secrets in git.
5. **Honest demo wording**: Orimiru demos use AI results computed in advance and explored
   interactively in the browser. Do not write "runs AI in your browser", do not claim accuracy, do not
   call the code open source (no licence chosen). Do not name hardware (GPU models, machines) on the
   site: it adds nothing for visitors and invites questions about whose equipment it is.
6. **Git**: this repository only. Never touch other repositories, `git config --global`, SSH config or
   existing remotes. Use the personal identity already set with `git config --local`. **Do not push,
   create GitHub repositories, enable Pages, change DNS, buy anything or edit real accounts** unless Kento
   explicitly asks in the current conversation.
7. **Keep this project out of other projects' material.** The `.no-handover` file in the root (not
   committed) marks that this folder must not be read into or mentioned in any work handover document,
   summary or repository. Do not remove it.
8. **QR codes** are generated only for a final public URL (`npm run generate:qr` enforces this).

## Environment

- Node lives in `.tools/` (project-local, git-ignored): `bash scripts/setup-node.sh`, then
  `export PATH=$PWD/.tools/node/bin:$PATH`. Nothing is installed globally; no sudo.
- Static site only: no backend, database, cloud, GPU, paid API or company environment.
- WebKit tests on Ubuntu without system codecs: `npm run setup:webkit` (stages libraries in `.tools/`).

## Stack

Astro 7 (static output) · TypeScript · Tailwind CSS 4 · Astro Content Collections (Markdown + zod schemas)
· vanilla JS (no UI framework) · Vitest · Playwright (Chromium + WebKit) · GitHub Pages + Actions.
Add dependencies only when clearly necessary.

## Commands

| Command                            | Purpose                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `npm run dev`                      | dev server at http://localhost:4321                                                           |
| `npm run build`                    | production build into `dist/` + `scripts/verify-build.mjs` (drafts, placeholders, privacy)    |
| `npm run preview`                  | serve `dist/`                                                                                 |
| `npm run lint` / `npm run format`  | ESLint + Prettier check / write                                                               |
| `npm run check`                    | `astro check` (types, content schemas)                                                        |
| `npm run test`                     | unit tests (vCard, site URL, link filtering, QR rules)                                        |
| `npm run test:e2e`                 | Playwright: 6 viewport sizes in Chromium, 2 in WebKit, against a build in `dist-e2e/`         |
| `npm run screenshots`              | review screenshots into `screenshots/` (`-- --all` for every size)                            |
| `npm run generate:qr`              | QR codes (SVG + PNG) into `qr/`                                                               |
| `npm run sync:orimiru`             | refresh `src/data/orimiru-demos.json` from the live Orimiru site (also runs daily in Actions) |
| `node scripts/generate-og.mjs`     | regenerate `public/og.png` and icons                                                          |
| `node scripts/capture-orimiru.mjs` | re-take the Orimiru demo screenshot                                                           |

Before finishing any change: `npm run lint && npm run check && npm run test && npm run build && npm run test:e2e`,
then look at fresh screenshots for anything visual.

## Where things live

| To change                                        | Edit                                                  |
| ------------------------------------------------ | ----------------------------------------------------- |
| Public URL, GitHub username, custom domain       | `src/config/site.config.json`                         |
| Name, role, photo, contact links                 | `src/config/profile.ts`                               |
| Hero text, About, beliefs                        | `src/content/about/{en,ja}.md`                        |
| Publications / projects / experience / interests | one Markdown file each in `src/content/<collection>/` |
| Buttons, headings, navigation labels             | `src/i18n/ui.ts`                                      |
| Colours, type, spacing tokens                    | `src/styles/global.css`                               |
| Schemas (validation)                             | `src/content.config.ts`                               |

Content changes must not require editing components. Details: `docs/CONTENT_GUIDE.md`.

## Design rules (summary — full version in `docs/DESIGN_SYSTEM.md`)

Minimal, research-oriented, quiet confidence. Light theme first, dark supported. Accent blue is for links
and primary actions only; grey is for metadata only. Hairline rules instead of boxing everything in cards.
No gradients, emoji, neon, particles, 3D, scroll-triggered animation, skill bars, badge walls or stat
counters. Japanese copy is written naturally (not translated word for word), one paragraph per source line.

## Writing rules

- English: natural, professional, plain. Japanese: natural and personal, not corporate.
- Every `{ en, ja }` field needs both languages; the build fails otherwise.
- Japanese paragraphs stay on a single source line (a line break becomes a visible space; the build checks).

## Documents

`README.md` (start here) · `docs/PROJECT.md` · `docs/ARCHITECTURE.md` · `docs/CONTENT_GUIDE.md` ·
`docs/DESIGN_SYSTEM.md` · `docs/DEPLOYMENT.md` · `docs/STATUS.md` · `docs/TASKS.md` · `docs/HANDOVER.md` ·
`docs/MISSING_INFO.md` · `CHANGELOG.md`

Update `docs/STATUS.md`, `docs/TASKS.md` and `CHANGELOG.md` when you finish a piece of work.
