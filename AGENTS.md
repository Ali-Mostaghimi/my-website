# AGENTS.md

Rules and notes for any AI assistant (Claude, Codex, Cursor, Copilot, …) working on this repository. Read this file before you change anything.

This is the personal resume and portfolio site of Ali Mostaghimi, Senior Android Software Engineer. It is live at https://alimostaghimi.ir. The site has three goals: getting hired, landing freelance projects, and building a personal brand.

## Working with the owner

- Ali writes in Persian. Reply to him in Persian unless he writes in another language.
- He wants to handle hosting, DNS and domain settings himself. Explain the steps; don't change those settings for him unless he asks.

## Content rules

1. **No location, anywhere.** Don't add a city, country, address or time zone to any page, meta tag, image or file, even if a source (LinkedIn, the CV PDF) shows one.
2. **No phone number.** Contact is by email, LinkedIn and GitHub only. Check screenshots for visible phone numbers before adding them.
3. **Facts only from Ali or his real sources** (his CV, LinkedIn, GitHub, or what he says in chat). Never invent numbers, roles, dates, employers, quotes or skills. Don't combine two figures into a new one (for example, don't add two savings figures into a total). If a fact is unconfirmed, ask him or leave it out.
4. **Recommendations are quoted word for word** in their original English on `index.html` and `/cv`. On `fa.html` they are shown as faithful Persian translations (`testimonialMeta` in `i18n-fa.js`), labelled as translated from LinkedIn. Do not add, drop or soften anything in a translation, and update it whenever the English original changes.
5. **The `/cv` page is for employers only.** It must not mention services, freelance availability, budgets or project inquiries. The freelance job in the experience timeline (2019–2020) stays, because it is work history.
6. **Persian text is formal** (رسمی), and dates on `fa.html` are Gregorian years.

## Keep the three pages in sync

The same content lives in three HTML files:

| Page | File | Audience |
|---|---|---|
| `/` | `index.html` | English: hiring, freelance and brand |
| `/fa.html` | `fa.html` | Persian (right-to-left), same sections as `index.html` |
| `/cv/` | `cv/index.html` | English, employers only (see rule 5) |

**When you change experience, case studies, projects, skills, education, stats or languages, update all three files** (translated into Persian for `fa.html`). Check before you finish that the three still agree.

**One intended difference: the Skills (Toolbox) section.** On `index.html` and `fa.html` it is written for clients, in plain language with few technical terms. On `cv/index.html` it is the full technical list for employers. Don't copy one version over the other.

Other intended differences:

- **Services** (`#services`) exist only on `index.html` and `fa.html`: five short cards in this order: MVP & product, Web, Android, Performance & reliability, Automation & AI. Keep the descriptions short and general; no past-work details or proof lines.
- **Contact** on `index.html` and `fa.html` has only the "I have a project" card (no hiring card).

Open source projects, in this order on all three pages: Diacoo, TapFlow, Currency Exchanger. Don't add others unless Ali asks.

Content shared through JavaScript only needs one edit:

- Work project cards: `WORK_PROJECTS` in `script.js` (English) and `work` in `i18n-fa.js` (Persian). Update both. `FEATURED_WORK` in `script.js` lists the five cards shown before "Show more" (chosen by Ali); the rest load behind the button.
- Recommendations: `TESTIMONIALS` in `script.js`; Persian role lines in `testimonialMeta` in `i18n-fa.js`.
- Company names, LinkedIn links and logos: `COMPANIES` and `LOGOS` in `script.js`, Persian names in `i18n-fa.js`.

## Technical notes

- Plain HTML, CSS and JavaScript. No build step, no framework, no package manager.
- **Don't load fonts, scripts or styles from outside the site** (Google Fonts, CDNs). In some networks they hang, and before the fonts were self-hosted that left the work cards and recommendations empty on the live site. Fonts live in `assets/fonts/` and are declared with `@font-face` at the top of `styles.css`.
- Scripts are loaded with `defer`. On `fa.html`, `i18n-fa.js` must stay before `script.js`.
- `script.js` is shared by all pages. A page in a subfolder sets `window.ASSET_BASE = "../"` before loading it, so image paths still point at `assets/`. Use `BASE + path` for any image path set from JavaScript.
- Don't set `loading="lazy"` on images created in JavaScript before they are in the page; the browser then never loads them.
- Code that touches an element only one page has (like `#contactForm`) must check that the element exists.
- Right-to-left: put overrides under `[dir="rtl"]` in `styles.css`. Numbers mixed with Latin letters or symbols (22M+, $92K, ~73%) need `dir="ltr"`, or `metricEl()` in `script.js`, or they display scrambled.
- Work project photos go in `assets/work/` with the file names listed in `WORK_PROJECTS`. A card without its image shows its key number instead.

## Contact form backend

- The form on `index.html` and `fa.html` POSTs JSON to a Cloudflare Worker (`worker/src/index.js`), which sends the message to Ali on Telegram. Setup steps for Ali are in `worker/SETUP.md` (Persian).
- `CONTACT_ENDPOINT` in `script.js` turns this on. While it is empty, or when sending fails, the form falls back to the visitor's email app (mailto), so no message is lost.
- The Worker must use the custom domain `api.alimostaghimi.ir`, never `workers.dev`: `workers.dev` is filtered in Iran.
- **Never put the Telegram token, chat id or any other secret in the repository.** They are Worker secrets (`wrangler secret put`). The `worker/` folder is public: the repository is public and GitHub Pages serves it too.
- To change who may send messages, edit `ALLOWED_ORIGINS` in `worker/wrangler.toml` and redeploy.

## Check before you commit

1. Run a local server and open all three pages:
   ```bash
   python3 -m http.server 8765 --bind 127.0.0.1
   ```
   http://127.0.0.1:8765/, http://127.0.0.1:8765/fa.html and http://127.0.0.1:8765/cv/
2. On each page: 15 work cards (5 visible until "Show more"), 3 recommendations, no broken images, no console errors except missing `assets/work/` photos.
3. Check `fa.html` at mobile width for horizontal overflow.
4. Run `node --check script.js i18n-fa.js` after editing JavaScript.
5. Search the changed files for a location or phone number before pushing (the repository is public).

## Deployment

- GitHub Pages serves the `main` branch of `Ali-Mostaghimi/my-website`. Pushing to `main` publishes the site within about a minute.
- **Don't delete or edit `CNAME` or `.nojekyll`.** `CNAME` holds the custom domain.
- DNS is moving from Liara to Cloudflare (needed for the Worker): four A records for the root domain pointing to GitHub Pages, and `www` as a CNAME to `ali-mostaghimi.github.io`, all DNS only (proxy off). `api.alimostaghimi.ir` is the Worker's custom domain.
