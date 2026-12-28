# Rohan B. Igave — Designer & Developer Portfolio

A responsive one-page portfolio for **Rohan B. Igave**, senior graphic designer, UI/UX specialist and full stack developer in Mumbai. Built with React 19, TypeScript and Vite, with plain CSS driven by design tokens. No UI kit.

> **Fifth content pass — new work, certificates, booking, new email, Vercel-ready.** The site and CV now use `rigave200@gmail.com`. The three Daikin pieces are replaced by the supplied high-resolution files (Smart Cooling, One Cooling and a Navratri leaflet in place of the earlier Dussehra ad). The five Udemy certificates are shown in a gallery dialog (image, date, hours, credential ID and verification link) and listed on the CV. "Schedule a call" in Contact opens a booking dialog backed by a small dependency-free booking API: it runs as serverless functions on Vercel (`api/*.js`, storing bookings in Upstash Redis) or as a local Node server (`server/index.mjs`, storing bookings in a JSON file). The birthdate stays on the CV, and no per-project dates or outcomes were added, as recommended. The site's own name stays "Rohan B. Igave" everywhere, and no custom domain is needed (deploy free on Vercel). Remaining notes are under [Still open](#still-open).

## Run it locally

Requires Node 20+ (built on Node 24).

```bash
npm install
npm run server     # booking API + built site on http://localhost:8787
npm run dev        # optional: Vite dev server on http://localhost:5173 (proxies /api to 8787)
npm run build      # regenerates the CV, type-checks, builds dist/
npm run preview    # Vite preview of dist/ (no booking API; dialog shows the email fallback)
```

For development with booking, run `npm run server` and `npm run dev` in two terminals and open `http://localhost:5173`. The Vite config proxies `/api` to `http://localhost:8787`. For a single production process, run `npm run build` then `npm run server` and open `http://localhost:8787`.

To deploy free on Vercel, see [Deploying](#deploying).

## What's on the page

- **Header** — sticky pill navigation with active-section highlight, light/dark toggle (remembers the choice, follows the OS on first visit), a "Start a project" CTA, and a mobile menu sheet with Escape, backdrop and focus handling.
- **Hero** — inset lavender panel: "Hi, I'm Rohan." masthead, a one-line positioning statement, "View my work" and "Get in touch" CTAs, the roles line (Senior Graphic Designer | UI/UX Specialist | Full Stack Developer), and the supplied portrait in a charcoal double-frame on a yellow sunburst with a sun seal.
- **About** — short intro ("Senior graphic designer at Unique Digital and developer with 5+ years creating identities and interfaces.") and belief statement, fact chips (Mumbai, India · 10th Pass · Marathi, English, Hindi), a yellow tile listing the fields and a charcoal tile ("Open for new projects") with sunburst rays.
- **Services** — four services on a butter panel, each with a brand-coloured icon chip (indigo, lavender, yellow, charcoal), title and one-line description.
- **Skills** — six cards on a bento grid (12 columns on desktop, two columns on tablet, one on phones), each with the level written beside the title, tool chips and focus lines. Cards use the brand palette: charcoal (Graphic Design), lavender (UI/UX), yellow (Video Editing), butter (App Development), paper and theme surfaces (Web Development, AI Tools).
- **Work** — heading "Selected work, from brand to build." with the note "Branding, print and web projects with the role behind each one." Seven supplied projects with filters (All work / Print & brand / Web). Each card shows the image on a tonal ground (paper, lilac or butter), a short title, client and project type; the Gold Loan sign board spans the full grid width. Each card opens a native `<dialog>` with the full image, client, project type, role, agency credit ("Via Unique Digital" on agency work), description, tags and a link to the contact form.
- **Process** — three approach principles (Listen first, Design deliberately, Deliver cleanly) above a five-step panel (Discovery, Research, Design, Development, Delivery).
- **Available for** — a yellow band listing the five kinds of work on offer and the closing line "Let's build something that works."
- **Contact** — charcoal panel with the heading, lead, email (`rigave200@gmail.com`, `mailto:` link), phone (`+91 93266 73110`, `tel:` link), location, availability and four actions: **Schedule a call** (opens the booking dialog), **Certificates** (opens the certificate gallery), **View portfolio** and **Download resume** — next to a validated form: name, email, project-type checkboxes, a conditional "Other" field and message. See [Booking backend](#booking-backend) and [Contact form delivery](#contact-form-delivery).
- **Footer** — charcoal strip with brand, tagline, nav, back-to-top link, and a base row with "All rights reserved © Rohan Igave 2026." and the three social links (Instagram, Facebook, Pinterest), which open in a new tab.

## Work entries

| # | Short title | Client | Project type | Role | Agency |
| --- | --- | --- | --- | --- | --- |
| 1 | Smart Cooling | Daikin | Wall branding | Senior Graphic Designer | Unique Digital |
| 2 | One Cooling | Daikin | Store branding | Senior Graphic Designer | Unique Digital |
| 3 | Navratri Leaflet | Daikin | Festive leaflet | Senior Graphic Designer | Unique Digital |
| 4 | AI Resume Builder | MG World | Web app | Designer & Developer | — (built solo) |
| 5 | Social Scheduler | Postler | Web app | Designer & Developer | — (built solo) |
| 6 | File Sharing | sharegb | Web app | Designer & Developer | — (built solo) |
| 7 | Gold Loan | Aditya Birla Capital | Glow sign board | Senior Graphic Designer | Unique Digital |

Descriptions use only the supplied images and Rohan's stated facts: Daikin wall branding for the Smart Cooling freezer; store branding for the One Nation. One Cooling Solution. range of eight products; a Navratri festive leaflet (Happy Navratri masthead, air conditioner, green exchange up to ₹6,500, easy EMI, warranty and installation panels — the visible offer copy); three web apps designed and built solo from UI to live server deployment; and a glow sign board for Aditya Birla Capital's new Gold Loan branch (English logo lock-up with Telugu headline panels). No per-project dates or outcomes are claimed.

## Assets and facts supplied in passes 3–5

| Asset | File | Notes |
| --- | --- | --- |
| Brand palette | `src/styles/tokens.css` | Exact swatches from the supplied colour sheet: `#FFE74C`, `#F7F5FB`, `#312F2F`, `#957FEF`, `#7161EF`. |
| Portrait | `public/portrait.png` | 483 × 608 illustration, shown at up to 404px wide in the hero. |
| Daikin wall branding | `public/work/daikin-smart-cooling.jpg` | 1800 × 1080 JPEG (web copy of the 5906 × 3544 `Deep Freezar.jpg` upload). |
| Daikin store branding | `public/work/daikin-one-cooling.jpg` | 847 × 1123 JPEG (web copy of `Range.jpg`). |
| Daikin festive leaflet | `public/work/daikin-navratri-leaflet.jpg` | 946 × 1338 JPEG, cropped to the artwork (web copy of `Navratri Leaflet.jpg`). |
| Aditya Birla Capital glow sign board | `public/work/aditya-birla-gold-loan.png` | 1339 × 171, Telugu + English panels. |
| MG World landing page | `public/work/mg-world.png` | 1365 × 680 screenshot. |
| Postler landing page | `public/work/postler.png` | 1365 × 678 screenshot. |
| sharegb landing page | `public/work/sharegb.png` | 1365 × 682 screenshot. |
| Certificate images | `public/certificates/*.jpg` | Five 1200 × 893 JPEGs rendered from the supplied Udemy certificate files. |
| Raw originals | `assets/originals/` | Full-size Daikin uploads, the five original certificate files and the former low-resolution Daikin thumbnails (not copied into `dist/`). |
| Email | `src/data/profile.json` → `profile.email` | `rigave200@gmail.com`; shown in Contact and on the CV. |
| Phone number | `src/data/profile.json` → `profile.phone` | `+91 93266 73110`; shown in Contact and on the CV. |
| Experience | `src/data/profile.json` → `experience` | Senior Graphic Designer · Unique Digital (Nov 2024 – Present); Co-Founder · Lakshit Ad Vision (Jun 2021 – Nov 2024). From the uploaded CV. |
| Education | `src/data/profile.json` → `profile.school`, `schoolYear` | 10th Pass · Navjeevan Vidyamandir, 2010. From the uploaded CV. |
| Certificates | `src/data/profile.json` → `courses` | Five Udemy certificates with date, hours, credential ID, verification link and image. See below. |
| Birthdate | `scripts/generate-cv.mjs` | 5 February 1996 on the CV PDF only; the site does not show it. |
| Social profiles | `src/data/profile.json` → `socials` | Instagram, Facebook, Pinterest. |

### Udemy certificates

All five are issued to "Rohan baban igave" (as printed by Udemy), reference number `0004`, and verify at the `ude.my` URL shown.

| Certificate | Issued | Hours | Credential ID | Image |
| --- | --- | --- | --- | --- |
| The Web Developer Bootcamp 2026 | Dec 28, 2026 | 74 | `UC-364e5898-8739-4bea-8aeb-e436badea76f` | `public/certificates/web-developer-bootcamp-2026.jpg` |
| Adobe Illustrator CC - Advanced Training Course | Mar 6, 2025 | 10 | `UC-49186ab2-de5a-4077-a154-3af074ccc54c` | `public/certificates/illustrator-cc-advanced.jpg` |
| Logo Design Mastery In Adobe Illustrator | Jan 15, 2025 | 6 | `UC-3dc3a783-0b74-4ef5-82ca-cf3c1c8ed85d` | `public/certificates/logo-design-mastery.jpg` |
| The Complete Adobe After Effects Bootcamp: Basic to Advanced | Sep 23, 2023 | 35 | `UC-a8bf3a1e-2663-48e9-9158-721cf9855c56` | `public/certificates/after-effects-bootcamp.jpg` |
| Graphic Design Masterclass - Learn GREAT Design | Sep 12, 2022 | 28.5 | `UC-a81888cc-0455-4f01-a0dc-bf3c5378d078` | `public/certificates/graphic-design-masterclass.jpg` |

The site lists them newest first in the **Certificates** dialog (first image eager/high priority, the rest lazy-loaded). The site and CV keep the name "Rohan B. Igave".

All project images are shown uncropped (`object-fit: contain`) on tonal grounds so the whole piece stays visible. The Navratri leaflet image was cropped below the footer rule to remove the empty white margin in the upload.

## Resume PDF

`public/Rohan_Igave_CV.pdf` is regenerated by `npm run cv` (also run by `npm run build`) from `src/data/profile.json` and `src/data/skills.json`. It is one A4 page:

- **Header** — name, the three-role line, contact row (Mumbai, phone, `rigave200@gmail.com`, availability) and the "R." monogram.
- **Profile** — three-line summary.
- **Experience** — Unique Digital and Lakshit Ad Vision, with periods and summaries taken from the uploaded CV (50+ client campaigns, 55+ creative projects, 30% faster turnaround; briefs, reviews, final artwork, mentoring).
- **Skills & Tools** — the six skill areas with tools and focus lines, read from `skills.json`.
- **Details** — Education (10th Pass · Navjeevan Vidyamandir, 2010), Languages (Marathi, English, Hindi), Certifications · Udemy (the five certificate short names in three lines) and Date of birth (5 February 1996, kept at Rohan's request).
- **Selected work** strip and footer.

## Booking backend

The booking API is dependency-free (Node built-ins only) and shares its rules and handlers between two hosts:

- **Local / self-hosted** — `server/index.mjs` serves both `/api/*` and the built site from `dist/` on `http://localhost:8787` (`npm run server`, built-in Node modules only). Bookings are stored in `server/data/bookings.json` (created on first booking; override with `BOOKINGS_FILE`), written atomically via a temp file and rename. Server options: `PORT` (default `8787`), `HOST` (default `127.0.0.1`), `BOOKINGS_FILE`.
- **Vercel** — `api/health.js`, `api/slots.js` and `api/bookings.js` are serverless functions using the same handler and storing bookings in **Upstash Redis** (REST API, no npm dependency), read from `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (or the older `KV_REST_API_URL` + `KV_REST_API_TOKEN`). Each date is a Redis hash (`rohan-portfolio:bookings:YYYY-MM-DD`), field = slot time; `HSETNX` makes slot claiming atomic. Without those env vars the site still deploys, and the booking dialog shows "Online booking is not set up yet. Email rigave200@gmail.com to arrange a call." See [Deploying](#deploying).

| Endpoint | Behaviour |
| --- | --- |
| `GET /api/health` | `{ ok: true, service: "rohan-portfolio-booking" }`. |
| `GET /api/slots?date=YYYY-MM-DD` | Returns open 30-minute slots for that date in IST: `{ ok, date, closed, timezone: "IST", horizonDays, slots }`. |
| `POST /api/bookings` | Body `{ name, email, date, time, topic? }`. Validates all fields, rejects Sunday/past/out-of-window/taken slots, returns `201 { ok, booking: { id, date, time, email } }`. Errors are `400` (validation), `409` (slot taken / too late) or `503` (storage unavailable / not configured). |

Rules (in `server/booking-core.mjs`): calls run Monday to Saturday, 11:00–17:30 IST in 30-minute slots, at least 2 hours ahead, up to 30 days out. Double bookings are rejected. All API responses are JSON with `Cache-Control: no-store`.

```bash
curl "http://localhost:8787/api/slots?date=2026-12-29"
curl -X POST http://localhost:8787/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha Rao","email":"asha@example.com","date":"2026-12-29","time":"11:00","topic":"Brand identity"}'
```

The frontend dialog (`src/components/ScheduleDialog.tsx`) fetches slots for the chosen date, renders them as radio chips, validates in the browser before posting, shows a booking receipt on success, and refreshes the slot list when a slot was just taken (409). If the API is unreachable, not set up (503) or a static host returns HTML instead of JSON, the dialog shows an inline message with `rigave200@gmail.com` so the visitor can still email.

Notes: no confirmation email, calendar invite or notification is sent, and there is no admin view; on Vercel, view booked slots in the Upstash Redis console (or add an admin/email step later). The API sends no CORS headers and is meant to stay on the same origin.

### Files

| File | Role |
| --- | --- |
| `server/booking-core.mjs` | Slot rules, validation, booking service (storage-agnostic). |
| `server/booking-api.mjs` | HTTP-agnostic route handler for health, slots and bookings. |
| `server/http-utils.mjs` | JSON response helper and body parser for plain Node and Vercel requests. |
| `server/file-store.mjs` | Local JSON-file store (`server/data/bookings.json`). |
| `server/upstash-store.mjs` | Vercel Upstash Redis REST store. |
| `server/vercel.mjs` | Vercel request/response glue. |
| `server/index.mjs` | Local Node server: API + static serving of `dist/`. |
| `api/health.js`, `api/slots.js`, `api/bookings.js` | Vercel serverless entry points. |
| `vercel.json` | Vercel build settings (framework Vite, `npm run build`, output `dist/`). |

## Still open

| Item | Where | Notes |
| --- | --- | --- |
| Project dates and outcomes | `src/data/portfolio.ts` (`projects`) | Intentionally not added, as recommended. The CV keeps only the agency-level figures from the uploaded CV. |
| Navratri leaflet replacing Dussehra | `src/data/portfolio.ts` (`daikin-navratri-leaflet`) | The new upload replaced the old low-resolution Dussehra press ad as the Daikin festive piece. The original is kept in `assets/originals/daikin/`; restoring it would take a re-upload, and it could then be shown as an eighth item if you want both. |
| Project short titles | `src/data/portfolio.ts` (`projects`) | Labels such as "Smart Cooling", "One Cooling", "Navratri Leaflet", "AI Resume Builder", "Social Scheduler", "File Sharing" and "Gold Loan" are working titles drawn from the images. |
| Certificate holder name | Udemy certificates | The Udemy-issued files print "Rohan baban igave"; the site and CV use "Rohan B. Igave" as asked. |
| Booking notifications | `api/*.js`, `server/booking-api.mjs` | Bookings are saved (Upstash on Vercel, JSON file locally), but no email or calendar notification is sent and there is no admin screen. |

## Editing content

- **Profile facts** live in `src/data/profile.json` and are read by the site and the CV script: `profile` (name, title, role, email, phone, location, education, school, schoolYear, birthdate, gender, languages, experience, availability), `experience[]` (`role`, `company`, `period`, `summary`), `courses[]` (`name`, `shortName`, `platform`, `date`, `hours`, `credentialId`, `url`, `image`) and `socials[]` (`label`, `href`). `phoneHref` in `portfolio.ts` derives the `tel:` link from `phone`; `shortName` is used only for the compact CV card. Social rows with an empty `href` are hidden.
- **Skills** live in `src/data/skills.json` (also read by the CV script): each has `id`, `title`, `level` (`Advanced` | `Intermediate`), `tools[]`, `focus[]`, `icon` and `tone` (`charcoal` | `lavender` | `yellow` | `butter` | `paper` | `plain`). Desktop grid spans are set per card id in `app.css`; `toolCount` is derived from the unique tools across all cards.
- **Services, principles, process steps, availability list and project types** live in `src/data/portfolio.ts` alongside `projects`, `projectFilters`, `experience`, `courses` and `contactEndpoint`.
  - `projects`: `id`, `title`, `shortTitle`, `client`, `category` (`print` | `web`), `categoryLabel`, `role`, `via?` (agency credit), `description`, `tags[]`, `image`, `width`, `height`, `alt`, `tone` (`paper` | `lilac` | `butter`), and `wide?` for the full-width sign board card. To add a project, drop the image in `public/work/` and add an entry; `width`/`height` should match the file so the card keeps its space before the image loads.
  - `projectFilters`: "All work" (`all`), "Print & brand" (`print`), "Web" (`web`).
- **Booking settings** (slot window, lead time, horizon, validation messages) live in `server/booking-core.mjs`; the setup/unavailable messages are at the top of `server/booking-api.mjs`.
- **Colours, spacing, type, radii, motion** are tokens in `src/styles/tokens.css`. Component and layout CSS is in `src/styles/app.css`; the reset and accessibility base is `src/styles/base.css`.
- **Fixed brand colours** (`--brand-*`: yellow, off-white, charcoal, lavender, indigo) stay the same in light and dark themes and drive the hero panel, the availability band, brand marks, card tones and icon chips. The `--color-*` tokens flip under `:root[data-theme="dark"]` (for example `--color-lilac` and `--color-butter` become deep plum and olive-brown so cards and tonal grounds stay readable).

### Copy notes

- Headlines and body text were tightened to fit the layout's reading rhythm; facts (5+ years, 10th Pass, three languages, the six skill areas with their exact tools and focus lines, the four services, the three principles and five process steps, the five availability items, email, phone, location, roles, agency credits, certificates, socials) come from the brief, the uploaded CV/files, the Udemy certificates or direct messages.
- The Contact lead was shortened to "Have a project in mind? Let's connect." to offset the two new Contact links ("Schedule a call", "Certificates") under the word budget. The densest 900px-tall window at 1440px wide measures 95 alphanumeric words including the sticky nav, form labels and controls (Hallmark gate 58 is a house guideline of about 80 words for prose-heavy pages; this layout's form labels and nav push the raw count above that, down from 98 before the trim).
- Project write-ups use what is visible in each supplied image plus the role, agency and project type given. The web apps are stated as designed and built solo from UI to live server deployment. No em or en dashes are used in site copy; the CV uses en dashes only in role periods.
- **Footer legal line** — the footer reads "All rights reserved © Rohan Igave 2026." as requested. Hallmark gate 19 flags "All rights reserved" as a stock footer phrase; it is dismissed (not waived) with a recorded reason on line 5 of `src/styles/app.css`, so `npm run lint:design` reports `0 FAIL, 0 REFLEX, 0 WARN, 1 DISMISSED`. The line can be removed at any time by deleting the sentence from `src/components/Footer.tsx` and the dismissal comment from `app.css`.

## Brand palette (supplied)

The five swatches below came from the supplied colour sheet. `tokens.css` is the source of truth; these are the exact hex values used for the fixed brand tokens and the light theme.

| Role | Token | Hex |
| --- | --- | --- |
| Yellow | `--brand-yellow` | `#ffe74c` |
| Off-white | `--brand-paper` | `#f7f5fb` |
| Charcoal | `--brand-charcoal` | `#312f2f` |
| Lavender | `--brand-lavender` | `#957fef` |
| Indigo | `--brand-indigo` | `#7161ef` |

Derived from those five:

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page backdrop | `--color-backdrop` | `#dcd4f7` | `#0f0d16` |
| Paper / cards | `--color-paper` | `#f7f5fb` | `#1a1724` |
| Soft paper | `--color-paper-2` | `#efebf8` | `#221e30` |
| Lilac panel (Skills) | `--color-lilac` | `#e4ddfb` | `#24203a` |
| Butter panel (Services) | `--color-butter` | `#fff4c2` | `#2c2818` |
| Ink | `--color-ink` | `#312f2f` | `#f4f1fa` |
| Accent (indigo CTA) | `--color-accent` | `#7161ef` | `#9c8ff7` |
| Deep accent text | `--color-accent-text` | `#5442d8` | `#b7acff` |
| Deep panel (Contact) | `--color-deep` | `#312f2f` | `#312f2f` |
| Deepest strip (Footer) | `--color-deep-2` | `#1e1c24` | `#1e1c24` |

Contrast pairings were checked before use: ink on lavender 5.26:1, white on indigo-deep hover 6.05:1, ink on yellow 13.46:1, off-white on charcoal 12.30:1, muted secondary text on charcoal 8.19:1.

### Type

- Display: **Outfit** (variable, weight 700) via `@fontsource-variable/outfit`.
- Body: **Plus Jakarta Sans** (variable, weights 400/600) via `@fontsource-variable/plus-jakarta-sans`.
- Fonts are bundled locally, so there are no third-party font requests at runtime.

## Contact form delivery

The form validates in the browser (no native browser bubbles), shows inline errors, moves focus to the first invalid field and keeps a live status region. Project type is a checkbox group (at least one required); choosing "Other" reveals a text field that is then required.

- **Default (no configuration)** — submitting a valid form opens the visitor's email app with a pre-filled message to `profile.email` (`rigave200@gmail.com`). Nothing is transmitted from the page; the status text explicitly says so. Deliverability depends on the visitor having a mail client.
- **With a form backend** — copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` to a URL that accepts a JSON `POST` of `{ name, email, projectTypes, other, message }` (Formspree, Basin, Getform, a serverless function, etc.). Only then does the page `POST` and report "Message sent" on success, or an error with the direct email as a fallback. Rebuild after changing env values.

The contact form itself sends nothing; the only server-side storage is the booking JSON file described above. No analytics or cookies.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Vite dev server at `http://localhost:5173` (proxies `/api` to `localhost:8787`). |
| `npm run server` / `npm start` | Start the booking API and serve `dist/` on `http://localhost:8787`. |
| `npm run build` | Regenerate the CV PDF, run `tsc --noEmit`, then build `dist/`. |
| `npm run preview` | Preview the production build without the booking API. |
| `npm run typecheck` | TypeScript check only. |
| `npm run cv` | Rebuild `public/Rohan_Igave_CV.pdf` from `profile.json` + `skills.json`. |
| `npm run lint:design` | Hallmark design lint + rendered screenshot checks against the running dev server. Expect `0 FAIL, 0 REFLEX, 0 WARN, 1 DISMISSED` (gate 19, the requested footer legal line). The script points at this machine's Hallmark install; change the path in `package.json` if you move it. |

## Project structure

```
index.html                  title/meta/OG tags, early theme script
vercel.json                 Vercel build settings (Vite, npm run build, dist/)
api/                        Vercel serverless functions: health.js, slots.js, bookings.js
server/
  index.mjs                 local Node server: booking API + static serving of dist/
  booking-core.mjs          slot rules, validation, booking service
  booking-api.mjs           shared HTTP-agnostic API handler + setup/unavailable messages
  http-utils.mjs            JSON responses + body parsing
  file-store.mjs            local JSON-file booking store
  upstash-store.mjs         Vercel Upstash Redis REST store
  vercel.mjs                Vercel request/response glue
assets/originals/           full-size Daikin uploads, Udemy certificate originals, retired thumbnails (not shipped)
public/                     favicon.svg, portrait.png, Rohan_Igave_CV.pdf
  work/                     7 project images (3 Daikin .jpg + Gold Loan + 3 web .png)
  certificates/             5 Udemy certificate images (1200 × 893 .jpg)
scripts/generate-cv.mjs     PDF CV generator (pdfkit)
src/
  App.tsx                   page composition
  main.tsx                  entry; imports fonts + styles
  data/
    profile.json            personal facts, experience, courses/certificates, socials (shared with the CV)
    skills.json             six skill areas: tools + focus + card tones (shared with the CV)
    portfolio.ts            services, principles, process, availability, project types, projects, contactEndpoint
  hooks/
    useTheme.ts             light/dark preference + meta theme-color
    usePortfolioEffects.ts  scroll reveal, active nav section
    useModalDialog.ts       native <dialog> showModal/close + scroll lock helper
  components/
    Header.tsx  Hero.tsx
    About.tsx   Services.tsx  Skills.tsx
    Work.tsx    ProjectDialog.tsx
    Process.tsx Available.tsx
    Contact.tsx Footer.tsx
    ScheduleDialog.tsx      slot picker + booking form + receipt + email fallback
    CertificatesDialog.tsx  five Udemy certificates with verify links
  styles/
    tokens.css              palette, spacing, type, radii, shadows
    base.css                reset, focus-visible, reduced motion
    app.css                 all component + responsive styles (top stamp carries the gate-19 dismissal)
.hallmark/                  design-lint screenshots and build log
.env.example                contact endpoint, local booking server, and Vercel Upstash env hints
.gitignore                  ignores node_modules, dist, .vercel, local env files and bookings.json
```

## Accessibility and behaviour

- Skip-to-content link, one `<h1>`, landmark sections with `aria-labelledby`, and visible `:focus-visible` rings on every interactive element (dark surfaces switch the ring to yellow).
- Project details, the booking dialog and the certificates dialog use native `<dialog>` (`showModal()`): focus moves into the dialog on open, returns to the trigger button on close; Escape, the close button and a backdrop click all close them; background scroll is locked while open. A shared `useModalDialog` hook handles this.
- Booking slots are real radio inputs inside a labelled fieldset with pill styling; selected state is shown with fill and ring, not colour alone. Validation errors use `aria-invalid`, `aria-describedby`, live regions and move focus to the first invalid field; success and error states are announced.
- An in-flight booking disables its submit button and ignores backdrop clicks; Escape and the close button still close the dialog, and nothing is double-submitted.
- Filters use `aria-pressed`; the result count is announced in a polite status region.
- Project-type options are real checkboxes inside a labelled fieldset; the selected state is shown with a high-contrast fill and focus ring, not colour alone.
- `prefers-reduced-motion` disables reveal animations, smooth scrolling and dialog entry motion.
- Scroll-reveal starts visible at rest and only hides under the `.js` class, so content still appears if scripts fail.
- Nothing is claimed that was not supplied: no invented clients, testimonials, project results, metrics or employers. Project descriptions use the supplied images and your stated role and agency credit; the CV uses facts from the uploaded CV and the supplied certificates; the contact form does not transmit anything by default.

## Deploying

### Free on Vercel (recommended)

The project is configured for Vercel with no domain needed; Vercel gives you a free `*.vercel.app` URL. `vercel.json` sets the framework to Vite, the build command to `npm run build` and the output to `dist/`. The three files in `api/` become serverless functions at `/api/health`, `/api/slots` and `/api/bookings`.

1. **Put the project on Vercel** — either import the folder from a GitHub/GitLab/Bitbucket repository in the Vercel dashboard (Add New → Project), or, with no Git repository, run `npx vercel` from this folder and follow the login prompts (`npx vercel --prod` for the production URL).
2. **Turn on booking storage (free)** — in the Vercel project open **Storage** (or Marketplace) → add **Upstash Redis** (free tier) → connect it to this project. Vercel injects `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or the older `KV_REST_API_*` names) automatically. Redeploy after connecting so the functions see the variables.
3. **Check** — open `https://<your-project>.vercel.app/api/health` (expect `{"ok":true,...}`), then "Schedule a call" in Contact: pick a date, book a slot, and confirm the slot disappears when you reopen the dialog. Bookings can be viewed in the Upstash Redis console.

Without the Upstash variables the site still deploys and every other feature works, but the booking dialog shows "Online booking is not set up yet. Email rigave200@gmail.com to arrange a call." That is also what happens on a plain static host.

Notes: bookings live in Upstash Redis, not on Vercel's filesystem, so they survive redeploys; the API sends no email or calendar notification yet and there is no admin screen. The contact form's default flow (visitor's email app) needs no server and works on Vercel as is.

### Other hosts

- **Static site only** — `npm run build` outputs a static site in `dist/`. Upload it to any static host (Netlify, Cloudflare Pages, GitHub Pages). It is a single-page site without client-side routing. For a GitHub Pages project subpath, set `base` in `vite.config.ts` to `/<repo-name>/`. On a static host, "Schedule a call" opens the dialog but cannot load slots; it shows the direct-email fallback.
- **Self-hosted with booking** — run `npm run build` and `npm run server` on a Node host with a persistent disk (a small VPS, Render/Railway/Fly with a volume, etc.) and put it behind HTTPS. Set `HOST=0.0.0.0` and `PORT` if the platform requires it, and point `BOOKINGS_FILE` at the mounted disk. Back up `bookings.json`; it is the only copy of booked calls.

## Still needed from Rohan

1. Optional: confirm the short project titles, or ask to restore the old Dussehra press ad alongside the new Navratri leaflet (needs a re-upload).
2. Optional: email notifications for new bookings (Upstash on Vercel, or the JSON file when self-hosted).
