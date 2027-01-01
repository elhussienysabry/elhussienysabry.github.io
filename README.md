# Elhussieny Sabry — Junior Data Engineer Portfolio

An editorial portfolio for a junior data engineer: warm paper tones, electric accents, a live
pipeline preview, a recruiter snapshot, in-depth project case studies, earned credentials, and a small
grid-restoration puzzle. Light and dark themes share one token system.

The site positions Elhussieny Sabry as a **Junior Data Engineer** and frames portfolio work as
problem → data challenge → engineering solution → value enabled. Projects, learning labs, design
studies, and synthetic or simulated datasets are labelled as such — none of the work is presented
as a company deployment.

Built with **React 19**, **TypeScript**, **Vite 6**, **Tailwind CSS v4**, **Framer Motion**, and
**Lucide** icons. Fonts are self-hosted; there is no backend and no tracking.

---

## Highlights

- **Recruiter snapshot** immediately below the hero: name, Junior Data Engineer positioning, concise
  overview, four featured projects (MIZAN → RetailFlow Pipeline → SalesPulse → Spark-Docker Lab), core
  skills, education, earned credentials, GitHub/LinkedIn links, and a download-CV action.
- **Separate pages** for Projects (`/projects`), About (`/about`), Resume (`/resume`), Notes
  (`/notes`), Guestbook (`/guestbook`), the Console (`/console`) and Settings (`/settings`), all in
  the chalkboard style.
- **Settings — site preferences** at `/settings`: theme, sound, page tone, master volume and reading
  font. Every choice is saved in `localStorage` under `es-settings-v1`. A short synthesised tone
  plays when a new page opens; browsers stay silent until the visitor clicks or presses a key.
- **Interactive console — a small simulator**: type `help`, `pipeline run`, `query select`, `projects`,
  `todo` or `open notes`. It simulates the RetailFlow and Spark runs, reads the site content, and
  navigates without a server. A status strip under the log shows the profile and the session: the
  command count, the last command, the theme and the clock. It sits in the home hero and on its own
  page.
- **Notes — a working desk** on the home page and at `/notes`: six engineering notes and three
  dated to-dos. Visitors read the home list. The owner unlocks an editor on `/notes` with a
  passphrase, then edits in the browser; save the text into `src/data/notes.ts` to publish it to
  every reader. Set `VITE_NOTES_KEY` to change the passphrase (default: `elhussieny`). The lock is
  a local guard, not server security.
- **Guestbook — “Pass me a note”**: a public sticky-note wall on its own page at `/guestbook`.
  Notes are stored as GitHub issues by a small serverless function; without that function the wall
  falls back to notes saved in the visitor's browser. Any visitor can add a note. The owner signs
  in on `/login` with `GUESTBOOK_ADMIN_PASSWORD`, then edits or hides notes on the wall.

  **Share the wall (GitHub Pages + Vercel API).** GitHub Pages cannot run the function, so deploy
  the repo on Vercel once and keep the pages on Pages:

  1. Create a repository for the notes, or use this one. Make a fine-grained GitHub token with
     Issues read/write on it.
  2. Import this repo on Vercel. Set `GUESTBOOK_GITHUB_TOKEN`, `GUESTBOOK_GITHUB_REPO`
     (`owner/repo`), `GUESTBOOK_ADMIN_PASSWORD` and `GUESTBOOK_ALLOWED_ORIGIN`
     (`https://elhussieny.site`). Deploy. The endpoint is then
     `https://<project>.vercel.app/api/guestbook`.
  3. In the GitHub repo, open Settings → Secrets and variables → Actions → Variables and add
     `VITE_GUESTBOOK_API` with that URL. The Pages workflow passes it to the build.
  4. Run the Pages workflow again. New notes appear for every visitor. Edit or close an issue on
     GitHub to change or hide a note there. `DELETE` closes the issue; GitHub keeps the record.
- **Page tone**: each route change plays one short sound from the browser's own audio engine. The
  set is modelled on a small desk studio: marimba and bell notes in D major pentatonic, plus
  filtered-noise paper and wood sounds. No audio file is downloaded, and Settings can turn the tone
  or all sound off.
- **One visual system**: the blog and the Spark docs keep their own layouts but now sit on the same
  chalkboard, with the notebook and the manual printed on paper sheets.
- **Bento project gallery** with category filters and accessible detail dialogs.
- **Case studies** covering schema drift, idempotent loads, data quality gates, and observability.
- **Certifications** with an earned-credential record, a certificate preview and keyboard-friendly
  lightbox for the NASA Space Apps Challenge achievement, and links to LinkedIn credential records.
- **Interactive engineering roadmap** from Python fundamentals to database internals, with a
  scroll-linked path, chapter jump rail, expandable milestone details, evidence notes, and a
  distinct future horizon for Apache Kafka and Cloud Storage.
- **Interactive architecture map** connecting sources, Kafka, Spark, cloud storage, and analytics,
  with clickable nodes and honest built/next/planned states.
- **Take a Break — Data Pipeline Challenge**: order Source → Ingestion → Processing → Storage →
  Analytics. Drag and drop on desktop, tap-to-place and arrow controls on touch devices. Includes a
  timer, attempt count, score, local best score, confetti, success state, and replay.
- **Motion with care**: Framer Motion transitions respect `prefers-reduced-motion`; the layout is
  responsive from 360 px upward.
- **One-page ATS-friendly CV** served from `public/CV.pdf`, generated from the editable LaTeX
  source at `cv/Elhussieny-Sabry-CV.tex` and mirrored by the `/resume` page.
- **Light and dark themes** with a header toggle, a light default, persisted choice, and no
  first-paint flash. Every section, the blog, and the Spark Learning Lab follow the same palette.
- **ES monogram branding**: a geometric favicon that pairs with the navbar logomark.
- **SEO and sharing**: Open Graph/Twitter metadata, a generated 1200×630 OG image, favicon, and
  robots configuration.

---

## Design System

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#f7f4ec` | Page canvas |
| Cream | `#fffdf8` | Cards and panels |
| Ink | `#15161f` | Primary text |
| Electric blue | `#2f55ff` | Links, focus, primary accent |
| Cyan | `#00a6c4` | Data/ingestion accents |
| Violet | `#7357ff` | Processing accents |
| Green | `#0a7d5c` | Success and health states |
| Coral | `#f25555` | Errors and warnings |
| Orange | `#ff7a2f` | Analytics and energy |
| Yellow | `#e3ac1f` | Highlights and stickers |

### Theming

Every surface, border, text and accent colour comes from the semantic tokens in
`src/styles/globals.css`. Light mode is the default palette; `html[data-theme='dark']` re-points
the same variables, so components never carry a second set of colours. Inverse panels (footer,
contact panel, tooltips, roadmap future cards) use the fixed `panel` / `on-panel` tokens and stay
dark in both themes.

- `src/lib/theme.tsx` owns the state: `light` or `dark`, stored under the `es-theme` key. Light is
  the default: a first visit with no saved key starts in light mode, then the chosen theme is kept.
- `index.html` applies the saved theme in an inline script before first paint, and the provider
  updates `theme-color` and `color-scheme` on every change.
- `src/components/ui/ThemeToggle.tsx` provides the header sun/moon switch button and the
  light/dark segmented switcher inside the mobile drawer.
- The blog scopes its own `--blog-*` tokens but reads the same theme attribute. The Spark docs
  keep their own palette and default to the portfolio theme on a first visit.

Typography pairs **Bricolage Grotesque** for display, **DM Sans** for body copy, **Instrument
Serif** for editorial italics, and **JetBrains Mono** for labels and data. All font files are
served locally from `public/fonts/`.

---

## Project Structure

```
portfolio/
├── cv/
│   └── Elhussieny-Sabry-CV.tex        # Editable LaTeX source for the one-page CV
├── public/
│   ├── CV.pdf                         # Latest CV (one page, A4, generated from cv/)
│   ├── og-image.png                   # 1200×630 social preview
│   ├── avatar.jpg
│   ├── certificates/
│   │   └── nasa_space_apps_2026.webp
│   ├── fonts/                         # Self-hosted WOFF2 fonts
│   ├── favicon.svg                    # ES monogram (source of truth)
│   ├── favicon-32x32.png              # Generated raster icon
│   ├── apple-touch-icon.png           # 180×180 touch icon
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/Layout.tsx          # Navbar, mobile menu, footer, scroll-to-top
│   │   ├── sections/                  # Hero, RecruiterSnapshot, About, Skills, Projects,
│   │   │                              # Case Studies, Certifications, Journey, Contact
│   │   └── ui/Components.tsx          # Section, FadeInView, Card, Badge, dividers
│   ├── data/portfolio.ts              # Single source of truth for content
│   ├── data/resume.ts                 # Resume/CV content shared with the /resume page
│   ├── docs/                          # Spark Learning Lab: pages, content, styles, diagrams
│   ├── hooks/usePortfolio.ts          # Active section, scroll progress, motion helpers
│   ├── lib/router.tsx                 # History-API router shared by portfolio and docs
│   ├── lib/theme.tsx                  # Theme provider, persistence, meta updates
│   ├── styles/globals.css             # Tokens, font faces, utilities, reduced-motion rules
│   ├── App.tsx
│   └── main.tsx
├── scripts/postbuild.mjs              # GitHub Pages 404 + docs route entry points
├── scripts/generate-icons.mjs          # Rasterises the favicon into PNG icons
├── index.html
├── vite.config.ts
├── vercel.json                        # Vercel build/output, rewrites, headers, caching
└── package.json
```

---

## Local Development

Requires Node.js 20+ and npm 10+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # type-check + production build to dist/
npm run preview    # http://localhost:4173
npm run icons      # regenerate favicon-32x32.png and apple-touch-icon.png
```

### Branding

`public/favicon.svg` is the source of truth: a 64 × 64 rounded tile with a geometric ES monogram
built from ten rectangles (bold strokes, square terminals, 8-unit letter gap) so it stays legible at
16 px. The ink tile separates the mark from light and dark tab bars.

After you edit the geometry in `favicon.svg`, mirror it in `scripts/generate-icons.mjs` and run
`npm run icons` to rebuild `favicon-32x32.png` and the 180 × 180 `apple-touch-icon.png`.

Content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts); section components are mostly
presentational. Roadmap milestones, statuses, objectives, evidence, and cross-technology
connections all live in `roadmapMilestones`.

### Updating the CV

The CV content is kept in sync between [`src/data/resume.ts`](src/data/resume.ts),
[`src/data/portfolio.ts`](src/data/portfolio.ts), the `/resume` page, and
[`cv/Elhussieny-Sabry-CV.tex`](cv/Elhussieny-Sabry-CV.tex). The CV is ordered Header/Overview →
Selected Projects → Technical Skills → Education → Certifications, with no standalone work
experience or open-source sections and no fabricated metrics.

After editing `cv/Elhussieny-Sabry-CV.tex`, compile it and copy the result to `public/CV.pdf` so
the download link stays stable:

```bash
cd cv
tectonic -X compile Elhussieny-Sabry-CV.tex   # or compile with XeLaTeX on Overleaf
cp Elhussieny-Sabry-CV.pdf ../public/CV.pdf
```

The source uses `iftex` so it also works with pdfLaTeX (Latin Modern) and XeLaTeX/LuaLaTeX
(Liberation Sans). The compiled PDF must stay one A4 page.

### Spark Learning Lab (docs)

The Apache Spark Learning Lab lives at **/spark** and is rendered by the same React application.

- Eight routes: overview, getting started, architecture, learning roadmap, practical labs,
  real-world use cases, business case studies, and resources.
- Page metadata, search entries, case studies, and use cases live in `src/docs/content.ts`;
  the 77-lab catalog and 14 modules live in `src/docs/labsData.ts`.
- Docs have their own scoped light-first dark/light theme and typography in `src/docs/docs.css`;
  the choice is stored under `spark-docs-theme` and does not affect the portfolio.
- Search is client-side (`Ctrl/Cmd+K`), code blocks support copying, and lab deep links open the
  targeted entry automatically.
- `scripts/postbuild.mjs` copies `dist/index.html` to `dist/404.html` and to each docs route
  directory so GitHub Pages serves direct loads and refreshes without a server rewrite.

### Roadmap statuses

| Status | Meaning |
| --- | --- |
| `completed` | Built and applied in a project on this site. |
| `explored` | Studied and experimented with, but not production-built. |
| `current` | Active study right now. |
| `next` | The next planned learning goal. |
| `planned` | A future goal after the previous milestone. |

Apache Kafka is `next`; Cloud Storage & Cloud Data Infrastructure is `planned` after Kafka. Both
render as dark "future horizon" cards and explicitly state that they are not current experience.
Hadoop and Airflow are `explored`; database internals and distributed systems are `current`.

---

## Signal Sync (Play section)

`src/components/sections/GameSection.tsx` contains a self-contained puzzle with no backend, login,
or external services:

- Three sectors — 3×3 (Bootstrap), 4×4 (Throughput), 5×5 (Orchestration). Puzzles are generated by
  scattering presses from a fully restored board, so a solution always exists.
- A move toggles one node and its four orthogonal neighbours. Restore every node before the move
  budget for that sector runs out.
- Scoring: sector base (120 / 220 / 340) + 15 per spare move + 2 points per second under 90.
  The best run total persists in `localStorage` under `es-signal-sync-best-v1`.
- States: start screen with rules, live play, per-sector clear, run clear, and a signal-lost state
  with retry (same board) or restart from sector 01. A reset button restores the current board.
- Controls: pointer/touch taps, plus a roving keyboard cursor — arrow keys move, Home/End jump,
  Space/Enter flips. The grid exposes node coordinates and online/offline state to assistive tech.
- Motion: overlays and meters use transforms/opacity only; `prefers-reduced-motion` removes the
  offsets and the spring/ticks while keeping every interaction functional.

---

## Deployment

### GitHub Pages

The site deploys automatically to **https://elhussieny.site/** (custom domain backed by `elhussienysabry.github.io`) through
`.github/workflows/deploy-pages.yml`.

- Pushes to `master` build the site and publish `dist` with GitHub's Pages actions.
- Pages uses **Settings → Pages → Source: GitHub Actions** with custom domain `elhussieny.site`.
- The `public/CNAME` file ensures the custom domain configuration persists across workflow runs.
- `import.meta.env.BASE_URL` resolves the CV, avatar, certificate image, and social preview image.
- `scripts/postbuild.mjs` adds `dist/404.html` plus an `index.html` entry point for every docs
  route, so `/spark` and its nested pages survive direct loads and refreshes.
- To deploy manually: **Actions → Deploy to GitHub Pages → Run workflow**.

### Vercel

`vercel.json` configures the Vite build, output directory, long-lived asset caching, security
headers, and inline PDF delivery for the CV. Rewrites map `/spark` and `/spark/*` to `index.html`
so the client router handles nested docs routes.

1. Import the GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Vercel detects Vite; the config supplies `npm run build` and `dist`.
3. Deploy. No environment variables are required.

To test a deployment without logging in:

```bash
npx vercel deploy --temporary --yes --verify
```

The resulting URL is temporary until claimed in Vercel. A logged-in `vercel deploy --prod` creates
a persistent production deployment.

`netlify.toml` is intentionally omitted; Netlify can use `npm run build` and `dist` directly.
`public/_redirects` supplies the `/spark` SPA fallback for Netlify-style hosting.

---

## Quality Checks

- `npm run typecheck` — strict TypeScript, no errors.
- `npm run build` — production bundle generated to `dist/`.
- Theme QA: light and dark modes; the choice survives reload; the theme attribute is set
  before first paint; `theme-color` follows the theme; every section, the mobile drawer, the blog
  and the docs route are checked; no console errors or failed assets.
- Lighthouse (mobile, local production preview): Performance 79–81 (run variance), Accessibility
  100, Best Practices 100, SEO 100, CLS 0. The performance score reflects the motion-heavy hero
  and roadmap; accessibility remains a hard constraint.
- Manual QA covers desktop/tablet/mobile layouts, all navigation links, CV download/view,
  game completion/error/replay, reduced motion, and console/network errors.
- Signal Sync QA: full three-sector solve, signal-lost and retry, keyboard-only play, best-score
  persistence, reduced motion, and no horizontal overflow at 320/390/768/1024/1440 px.
- Hero stack ribbon QA: four duplicated groups translate by exactly −50% for a seamless loop,
  hover/focus and manual pause both halt it, and reduced motion falls back to a static wrapped list.
- Footer QA: the first name fits its container at 320–1440 px with no clipped or invisible letters.
- Roadmap QA covers every status label, all 11 Kafka objectives, all 12 Cloud Storage objectives,
  expandable cards, chapter jump links, architecture node focus/click states, the horizontal mobile
  chapter rail, reduced-motion behavior, and overflow at 390 px.
- Spark docs QA covers all eight routes, direct refresh and 404 fallback, sidebar/breadcrumbs/
  previous-next links, Ctrl/Cmd+K search and lab deep links, the 77-lab filters, code copying,
  dark/light persistence, mobile drawer and collapsible TOC, and overflow at 390/820/1440 px.

---

## Contact

- GitHub: [elhussienysabry](https://github.com/elhussienysabry)
- LinkedIn: [in/elhussienysabry](https://www.linkedin.com/in/elhussienysabry/)
- Email: elhussienysabry@gmail.com
- Location: Menoufia, Egypt

---

MIT © Elhussieny Sabry
