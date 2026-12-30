# CLAUDE.md: kza-website

- Client site of Karagoz Aviation LLC. A real business uses it: be careful with texts, contacts and legal wording.
- GitHub: https://github.com/sergeymoryakov/kza-website (public)
- Live: https://karagozaviation.com
- Stack: plain HTML, CSS, JavaScript, Web Components (no shadow DOM), Vite 8

## Run and check
The README has no run instructions on purpose: the site isn't open source.
- Needs Node.js 20.19+ or 22.12+.
- First time on a new computer: `git clone https://github.com/sergeymoryakov/kza-website.git`, `cd kza-website`, `npm install`
- `npm run dev`: local development version, usually at http://localhost:5173. Opening `index.html` directly doesn't work: the page needs Vite.
- `npm run build-gh-pages`: builds the site into `dist/`. `npm run preview`: shows that build.
- Before a commit: build and preview. Check at 375 px and desktop width, with the animation on and off, and with the keyboard (Tab, Enter, Escape).
- UI kit, with `npm run dev` running: http://localhost:5173/src/development/ui-kit.html. It isn't part of the build.

## Deploy
- GitHub Pages serves the `gh-pages` branch. Run `npm run build-gh-pages`, then `npm run deploy-gh`. It publishes immediately: **ask first**.
- `deploy-gh` doesn't build by itself: without the build step it publishes an old `dist/`.
- `main` holds the source only. Vite `base` is `/`.
- `public/CNAME` holds the domain name. Without it the domain stops working.

## Structure
- `index.html`: the whole page, with the Privacy Policy and Terms in the pop-up
- `src/index.js`: menu, pop-up, cards. `src/animation.js`: videos, loaded only when switched on
- `src/components/cardsData.js`: text, icon and picture of each service card
- `src/styles/`: one file per section; colors and sizes are variables in `index.css`

## Rules
- Font General Sans comes from Fontshare (named in the Privacy Policy, section 6: update it if the font source changes). Never put its files in this repo: the licence doesn't allow passing them on.
- Keep `public/images/kza_logo.png`: it's the link preview picture (`og:image`).
- New pictures: WebP, with `loading="lazy"` below the first screen.
- Match upper and lower case in file names exactly.
- After a content change, update "Last update" in the legal texts only if those texts changed.
- Not open source: see `LICENSE.md`.
