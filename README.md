# Ana’s Bakery

> **GOD IS WITH US** — Freshly baked Ghanaian bread at **Little Roses, Ashaley Botwe, Accra, Ghana**.

A fast, responsive static website built with plain **HTML**, **CSS**, and **JavaScript**. There is no shopping cart — clicking any bread opens WhatsApp directly with a prefilled enquiry message for that loaf.

## Features

- **Direct WhatsApp Enquiry (No Cart)**: All 6 bread cards and footer bread links open `https://wa.me/233559768383` with a prefilled message for the selected bread.
- **Interactive Quick Enquiry Form**: Choose a bread, optional quantity/note, and preferred WhatsApp line (**0559768383** or **0505067262**) to compose a ready-to-send WhatsApp message.
- **Responsive Design**:
  - Natural fixed top navbar that gains a frosted dark backdrop on scroll.
  - Animated mobile slide-down menu with staggered link transitions and hamburger-to-X toggle (`Escape` closes the menu).
  - **Our Services** grid displays 3 cards across on desktop and **2 cards side-by-side × 3 rows down** on mobile.
  - Category filter chips (`All Breads`, `Sweet Loaves`, `Classic Daily`) and an accessible testimonial carousel.
- **Performance**: All images converted to `.webp` with explicit `width`/`height` attributes, hero image preload with `fetchpriority="high"`, lazy loading below the fold, and deferred vanilla JavaScript.
- **SEO, GEO & AEO**: Meta tags, Open Graph/Twitter Card, Ghana local geo tags (`GH-AA`), `Bakery` / `WebSite` / `FAQPage` JSON-LD structured data, visible FAQ accordion, `robots.txt`, `sitemap.xml`, `llms.txt`, and `site.webmanifest`.

## Breads Offered

1. **Sugar Bread** — `assets/images/sugar-bread.webp`
2. **Butter Bread** — `assets/images/butter-bread.webp`
3. **Tea Bread** — `assets/images/tea-bread.webp`
4. **Coconut Bread** — `assets/images/coconut-bread.webp`
5. **Chocolate Bread** — `assets/images/chocolate-bread.webp`
6. **Brown Bread** — `assets/images/brown-bread.webp`

## Contact Details

- **Location**: Little Roses, Ashaley Botwe, Accra, Ghana
- **Primary Phone / WhatsApp**: `0559768383` (`+233 55 976 8383`)
- **Secondary Phone / WhatsApp**: `0505067262` (`+233 50 506 7262`)

## Project Structure

```text
bakery/
├── index.html          # Main page with semantic markup and JSON-LD schema
├── styles.css          # Responsive theme and animations
├── script.js           # Nav toggle, filters, testimonial carousel, WhatsApp form
├── assets/images/      # Optimized WebP bread & hero images (+ original JPGs)
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # XML sitemap
├── llms.txt            # Concise summary for AI answer engines
├── site.webmanifest    # Web app manifest
└── README.md
```

## Run Locally

Open `index.html` with a local static server (e.g. VS Code Live Server) or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before Deploying

- Replace the placeholder domain `https://anasbakery.gh/` in `index.html`, `sitemap.xml`, and `robots.txt` with your live domain.
- Optionally remove the original `.jpg` files in `assets/images/` if you no longer need backups.
# anasbakery
# anasbakery
