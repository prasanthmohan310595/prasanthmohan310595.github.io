# Prasanth Mohan — Portfolio

A responsive single-page portfolio built with plain HTML, CSS and JavaScript. No build step, frameworks or external dependencies.

## Structure

- `index.html` — all page content (hero, impact, AI agents, case studies, projects, career, services, contact).
- `assets/css/styles.css` — styles, including responsive and reduced-motion rules.
- `assets/js/main.js` — terminal animation, stat counters, AI-agent walkthrough tabs and nav highlighting.
- `profile.webp`, `PM_CV.pdf` — profile photo and downloadable resume.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **master** and **/(root)**, then save.
4. After GitHub finishes publishing, visit https://prasanthmohan310595.github.io/.

## Customize

- **Projects:** AI and Playwright work goes in the `.spots` cards; older repos go in the collapsible `.foundations` list.
- **AI agents:** mark each tab and panel as `own` (built from scratch) or `team` (team library I use and support) so ownership stays clear.
- **Impact stats:** the number in `data-count` is animated on scroll.
- **AI agent walkthroughs:** each tab in `#ai` maps to a `role="tabpanel"`; the `.node` steps animate in order.
- **Terminal:** edit the `script` array in `assets/js/main.js`.

## Confidentiality

- Employer work is described by architecture and outcomes only; internal client, service and system names are generalised.
- No private company code or confidential URLs are exposed, and no phone number is displayed on the page.

## Local preview

Open `index.html` directly in a browser, or run `python -m http.server` in the repository root and visit http://localhost:8000.
