# wannit

**Everything you want, in one place.**

Save it now, decide later. wannit is a free Chrome extension that turns the scattered "maybe" of online shopping (fourteen open tabs, forgotten screenshots, links buried in notes) into one calm, beautiful wishlist.

One click captures any product with its photo, price and link, from any store. Group finds into lists, spot discounts at a glance, and go back to the shop only when you're sure. No account. No subscription. Your wishlist never leaves your browser.

**[Visit the site and try the live demo →](https://martinzg16.github.io/wannit/)**

## Why wannit

- **One click, any store.** wannit reads the product on the page you're viewing: photo, price, name and link. You review it, pick a list, and get on with your day.
- **As many lists as plans.** The new flat, gift ideas, that "someday" trip. One product can live in several lists, and each list builds its own cover from what's inside.
- **Prices with context.** Original price, saved price and what you'd save. Filter to deals only and see what your list adds up to before you decide.
- **Price-drop alerts** on supported stores (Nike Spain and Everyday Better Club). Elsewhere, save again to refresh the price.
- **Smart categories.** Suggested as you save, and a product can belong to more than one.
- **Yours, for real.** Everything is stored locally in Chrome. No sign-up, no backend, nothing sent anywhere. Export your collection as JSON whenever you like.

## Get it

wannit isn't on the Chrome Web Store yet. Download the extension (v0.14.0) from the [website](https://martinzg16.github.io/wannit/) and follow the six-step guided install. It takes about a minute and the page walks you through loading an unpacked extension, following [Chrome's official steps](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

## About this repository

This repo is wannit's public landing page and download, served from the root of `main` with GitHub Pages. The lists themselves are created and managed in the extension's popup and wishlist view, with no account or backend.

- Plain HTML, CSS and JavaScript, with no runtime or build dependencies.
- Fonts and their licences live in `assets/fonts/`. Illustrations are original SVGs made for the site.
- The interactive demo uses fictional products and prices, kept apart from any real collection. No personal wishlist data is included.

### Onboarding (0.9.5)

A direct download, a six-step install guide with locally saved progress, installation illustrations, a reversible "save a product" demo, and a mobile path that hands you over to your computer. Inside the extension: a three-step welcome, help reachable from the popup, and first steps in the empty collection. `onboarding.js` and its styles are shared by both surfaces, so keep the copies in sync when you edit them.

The welcome only opens on a fresh install and never interrupts updates. Its scenes are illustrations: no sign-up prompts and no sample data added to your collection.

### Languages

The site is written in English. `i18n.js` shows it in Spanish when the visitor's system language is Spanish, and English for everything else. The EN/ES switcher in the header overrides that and is remembered on the device. If you change or add copy, add its Spanish to the dictionary in `i18n.js`, or that text will show in English on the Spanish site.

### Local preview

Serve this folder with any static HTTP server. Publishing to GitHub Pages is a separate step from building the DEV extension.

---

A personal project by [@martinzg16](https://github.com/martinzg16).
