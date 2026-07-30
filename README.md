# BLN Energy — Corporate Website

A premium, static corporate website for **BLN Energy**, an Engineering, Procurement and Construction Management (EPCM) company serving the Oil & Gas, Petrochemical, Power, Energy, Infrastructure and Industrial Plants sectors.

Built with **plain HTML5, CSS3 and vanilla JavaScript only** — no frameworks, no build tools, no npm, no backend. Works immediately on GitHub Pages (or any static host) with zero configuration.

## Structure

```
├── index.html          Homepage
├── about.html           About / mission / vision / values / history / HSE
├── services.html        14 EPCM service disciplines
├── industries.html       Sectors served
├── projects.html         Filterable project portfolio
├── careers.html          Open positions + application form
├── contact.html          Contact info, form, map
├── privacy.html          Privacy policy
├── 404.html              Custom not-found page
├── css/style.css         Full design system (colors, components, animations)
├── js/script.js          Nav, mobile menu, scroll reveal, counters, filters, forms
├── js/partials.js        Shared nav + footer markup (injected on every page)
├── images/assets/        Logo + generated favicons
├── favicon.ico
├── robots.txt
└── sitemap.xml
```

## How the shared nav/footer works

Every page has empty placeholders:

```html
<header class="navbar" id="navbar-include"></header>
...
<footer class="footer" id="footer-include"></footer>
```

`js/partials.js` fills these in on every page load, so the navigation and footer only need to be edited in **one place** (`js/partials.js`) instead of in all 9 HTML files.

## Editing content

- **Text/images**: edit the relevant `.html` file directly.
- **Colors**: all colors are CSS variables at the top of `css/style.css` (`--navy`, `--red`, etc.) — sampled directly from the official logo.
- **Navigation/footer links**: edit `js/partials.js`.
- **Images**: currently loaded from Unsplash (free stock photography) via `https://images.unsplash.com/...` URLs. Replace with your own photos in `images/` and update the `src` attributes if you'd like fully self-hosted images.

## Deploying to GitHub Pages

1. Push all files to a GitHub repository (root of the repo, or `/docs` — whichever you configure).
2. Go to **Settings → Pages** in the repository.
3. Set **Source** to the branch/folder containing these files.
4. That's it — no build step required. The site is live as-is.

## Contact

Office 2703, Al Hind Tower, Al Khan, Sharjah, UAE
Phone: +971 6 715 8280
Email: info@blnenergy.com
Website: www.blnenergy.com
