# alimostaghimi.ir

Personal resume and portfolio site of Ali Mostaghimi. Plain HTML, CSS and JavaScript, no build step.

## Files

| File | What it holds |
|---|---|
| `index.html` | English page |
| `fa.html` | Persian page (right-to-left) |
| `cv/index.html` | Recruiter-only resume at `/cv` (no services or freelance content) |
| `styles.css` | Styles for both pages |
| `script.js` | Recommendations, work project cards (English), contact form, theme |
| `i18n-fa.js` | Persian texts for the work project cards and labels |
| `assets/` | Photo, CV PDF, fonts, company logos, project screenshots |
| `worker/` | Contact form backend on Cloudflare Workers; setup steps in `worker/SETUP.md` |
| `AGENTS.md` | Project rules for AI assistants (`CLAUDE.md` points to it) |

## Common edits

- **Experience, case studies and skills** appear in `index.html`, `fa.html` and `cv/index.html`. Change all three when you update them.
- **Work project photos:** put an image in `assets/work/` with the file name listed in `script.js` (for example `torob-map-tiles.png`). Until the file exists, the card shows its key number instead.
- **Replace the CV:** overwrite `assets/Ali-Mostaghimi-Resume.pdf`.
- **Recommendations:** edit the `TESTIMONIALS` list in `script.js` (and `testimonialMeta` in `i18n-fa.js` for the Persian role lines).

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://127.0.0.1:8765.
