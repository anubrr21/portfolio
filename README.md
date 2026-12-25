# Anubrata Bhattacharyya — Portfolio

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run locally

Double-click `index.html`, or serve the folder:

```bash
python -m http.server 5510
```

Then open http://localhost:5510.

## Deploy

Drag the folder onto Netlify Drop, or push it to a GitHub repo and enable GitHub Pages (Settings → Pages → Deploy from branch → `/root`). Vercel and Cloudflare Pages also work with no configuration.

## What is live

- **GitHub feed** — repositories, stars, language mix and last-push times come from the public GitHub API for `anubrr21`. If the API is rate-limited, a saved snapshot is shown.
- **Contact form** — submits through FormSubmit to `anubratabhattacharyya81@gmail.com`. The first submission after deploying triggers an activation email from FormSubmit; click the confirm link in it once, and every later message arrives in the inbox. If the relay is unreachable, the form falls back to opening the visitor's mail app with the message prefilled.
- **WhatsApp** — the "Send on WhatsApp" button opens a chat with +91 89770 39397 using the form text.
- **Orbital hero** — a real Keplerian-style integrator: click to launch satellites, move the cursor to bend gravity.
- **Showreel** — recordings and screenshots of every project, with filters, auto-tour, a film strip, a scrolling wall and a full-screen viewer.
- **The Lab** — an instrument-style viewer for the October builds. Click a tab, use the arrow keys, or let it rotate on its own; it stops as soon as you take over.
- **Command palette** — `Ctrl/⌘ + K`.

## Editing content

- Showreel projects: `js/projects.js`; their media lives in `assets/media/<id>/` (`.webp` screenshots, `.mp4` recordings)
- Text and other projects: `index.html` (the Lab panels are the `deck-panel` articles inside `#lab`)
- Tech-stack tiles and their "where I used it" notes: the `TECH` array in `js/main.js`
- Colours and fonts: the `:root` variables at the top of `css/style.css`
- Resume PDF: replace `assets/ANUBRATA_BHATTACHARYYA_Resume.pdf`
