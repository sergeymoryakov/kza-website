# Karagoz Aviation LLC Website

One-page website of [Karagoz Aviation LLC](https://karagozaviation.com), a company that promotes aviation sales and business development. Developed by [Sergey Moryakov](https://github.com/sergeymoryakov).

**Live site:** https://karagozaviation.com

## Features

-   One-page layout, from small phones to ultra-wide screens
-   12 service cards that flip to show details
-   3D animations (logo, aircraft, engine) that load only when the visitor switches them on
-   Works with the keyboard and screen readers, and respects the "reduce motion" setting
-   Small first load: WebP pictures, loaded when needed

## Tech stack

-   HTML, CSS and JavaScript, with Web Components for buttons and cards (no framework)
-   [Vite](https://vite.dev) for local development and the build
-   GitHub Pages for hosting
-   Font: [General Sans](https://www.fontshare.com/fonts/general-sans), loaded from Fontshare

## Run it locally

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```
git clone https://github.com/sergeymoryakov/kza-website.git
cd kza-website
npm install
npm run dev
```

Then open the address shown in the Terminal (usually http://localhost:5173). Opening `index.html` directly in the browser doesn't work, because the page needs Vite.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development version |
| `npm run build-gh-pages` | Builds the site into `dist/` |
| `npm run preview` | Shows the build from `dist/` |
| `npm run deploy-gh` | Publishes `dist/` to the live site. Build first |

With `npm run dev` running, the UI kit (logos, buttons, tags, cards) is at http://localhost:5173/src/development/ui-kit.html

## Structure

```
index.html          the page, including the legal texts
src/index.js        menu, pop-up and service cards
src/animation.js    3D animations
src/components/     Web Components and the text of the service cards
src/styles/         one CSS file per section
src/development/    UI kit page (not published)
public/             pictures, icons, logos, videos and the domain name (CNAME)
```

## Copyright and Legal Disclaimers

### Copyright Notice

Copyright © 2024-2026 Karagoz Aviation LLC. All rights reserved.

The content and source code of this website are not open source and may not be reused without prior written permission. See [LICENSE.md](LICENSE.md).

### Disclaimer of Warranties

This project is provided "as is", without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose and noninfringement. In no event shall the authors or copyright holders be liable for any claim, damages or other liability, whether in an action of contract, tort or otherwise, arising from, out of or in connection with the project or the use or other dealings in the project.

### Limitation of Liability

In no event shall Karagoz Aviation LLC be liable for any special, direct, indirect, consequential, or incidental damages or any damages whatsoever, whether in an action of contract, negligence or other tort, arising out of or in connection with the use of the project or the contents of the project. Karagoz Aviation LLC reserves the right to make additions, deletions, or modifications to the contents on the project at any time without prior notice.
