# Chicken Banana Ball 🍌🐔⚾

A small multi-page info site for our silly, timed backyard baseball event — a summer remix of Banana Ball for kids and kids at heart.

**Live site:** once deployed → `https://<your-username>.github.io/<repo-name>/`

## Pages

- `index.html` — Home (hero, countdown, what it is, the teams)
- `rules.html` — the house rules
- `roles.html` — roles you can fill on the day
- `schedule.html` — how the day flows
- `faq.html` — frequently asked questions

## Supporting files

- `assets/styles.css` + `assets/site.js` — shared design, countdown, and interactions
- `team-logos/` — Flying Bananas & Diving Chickens logos used across the site
- `.nojekyll` — tells GitHub Pages to serve files as-is
- `Chicken_Banana_Ball_Rules.docx` — the source rules document (kept in sync with the Rules page)
- `team-logo-prompts.md`, `*.svg` — working notes/assets (not required by the site)

## Deploy to GitHub Pages

1. Create a new repo on GitHub (e.g. `chicken-banana-ball`).
2. Upload everything in this folder to the repo root (or push from your computer). Keep the `assets/` and `team-logos/` folders alongside the HTML.
3. In the repo: **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Pick branch `main` and folder `/ (root)`, then **Save**.
6. Wait ~1 minute, then visit the URL shown on that Pages settings screen.

To update the site later, edit the files and push again — Pages redeploys automatically.

## Notes

- Fonts load from Google Fonts, so the styled type needs an internet connection (GitHub Pages always has one).
- The countdown currently targets the next January 1 at midnight as a placeholder. To set the real event date, edit the target in `assets/site.js` and the "Date TBD / Time TBD / Location TBD" text in `index.html` and `schedule.html`.

## Status

Official Rules — Working Draft v0.1.
