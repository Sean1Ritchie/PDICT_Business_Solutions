# PDICT Business Solutions — Website

A premium, fully self-contained marketing website for **PDICT Business Solutions** — a Johannesburg-based business consultancy spanning strategy, digital transformation, marketing and creative media production.

Built as static **HTML + CSS + vanilla JavaScript** (no build step, no framework lock-in). It opens instantly in any browser, imports straight into GitHub, and is structured to be converted into a Shopify theme later (see the Shopify section below).

---

## 1. Quick start

No installation or build is required.

- **Open locally:** double-click `index.html`, or serve the folder with any static server (e.g. `npx serve` or VS Code Live Server) for the cleanest experience.
- **Deploy as static hosting:** push to GitHub and connect to GitHub Pages, Netlify, Vercel, or Cloudflare Pages — the root of the repo is the site root.

```
/  (repository root — push the contents of this "Website Code" folder)
├── index.html            # Homepage
├── about.html            # About / mission / vision / values / leadership
├── services.html         # Detailed service breakdowns
├── industries.html       # Industries with interactive filtering
├── case-studies.html     # Portfolio framework (expandable cards)
├── contact.html          # Contact form + Google Map + details
├── 404.html              # Branded not-found page
├── robots.txt
├── sitemap.xml
├── .gitignore
├── README.md
└── assets/
    ├── css/styles.css     # Full design system (tokens + components)
    ├── js/main.js         # Motion & interaction engine (no dependencies)
    └── img/               # Logo variants + favicon (SVG)
```

### Uploading to GitHub

This folder **is** the repository — `index.html` sits at the root, which is what GitHub Pages and most static hosts expect.

**Option A — GitHub website (no command line):** create a new repository, click *Add file → Upload files*, then drag in everything inside this `Website Code` folder (including the `assets` folder). Commit.

**Option B — command line:**
```bash
cd "Website Code"
git init
git add .
git commit -m "Initial commit: PDICT Business Solutions website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

To publish for free, enable **GitHub Pages** (Settings → Pages → Source: `main` branch, root folder). The `404.html` will be served automatically for unknown URLs.

---

## 2. Brand system & rationale

The brief provided **no existing branding**, so a complete premium brand system was created from scratch. Every decision below is intentional and easy to adjust via CSS variables in `assets/css/styles.css`.

### Logo
A geometric monogram of the letter **P**, with three **ascending bars** nested in the counter space. The bars read as a growth chart — directly signalling the company's core promise (business growth) while the clean letterform keeps it corporate and timeless. Provided in three variants:

- `logo-light.svg` — for dark backgrounds (used in nav and footer)
- `logo-dark.svg` — for light backgrounds
- `logo-mark.svg` — standalone mark
- `favicon.svg` — rounded-tile app icon

**Rationale:** a monogram + wordmark scales cleanly from favicon to billboard, avoids literal/clip-art clichés, and the gold gradient reads as premium without being loud.

### Colour palette
| Token | Hex | Use & rationale |
|---|---|---|
| Ink | `#0A0E1A` | Near-black navy. Authority, intelligence, premium depth. |
| Deep navy | `#0F1730` | Primary dark surfaces (hero, footer, dark sections). |
| **Gold** | `#E8B84B` | Primary accent. Warmth, value, "premium" without flashiness. |
| Gold deep | `#C8902B` | Gradients, hover states, text on light. |
| Indigo | `#6E8BFF` | Secondary accent — signals digital / innovation. |
| Teal | `#4FD1C5` | Tertiary accent — signals growth. |
| Paper | `#F7F4ED` | Warm off-white page background — softer and more premium than pure white. |
| Slate | `#1A2238` | Primary body text on light. |

**Rationale:** navy + gold is a timeless, trustworthy pairing used across high-end professional services; the warm paper neutral and restrained digital accents keep it modern rather than stuffy.

### Typography
- **Fraunces** (display serif) for headlines — sophisticated, editorial, premium.
- **Inter** (sans-serif) for UI and body — exceptionally legible, modern, neutral.

**Rationale:** the serif/sans pairing is a hallmark of top-tier agency sites — the serif carries personality and authority while the sans keeps everything clean and readable. A fluid `clamp()`-based type scale keeps the hierarchy elegant at every screen size.

### Motion language
Smooth, purposeful, never distracting — using premium easing curves (`cubic-bezier(0.22, 1, 0.36, 1)`). Implemented: intelligent loader, staggered hero headline reveal, scroll-reveal of content, animated counters, magnetic buttons, cursor-following card spotlights, parallax depth, a scroll-driven process timeline, expandable case cards, a custom cursor on fine-pointer devices, and a scroll-progress bar. **All motion respects `prefers-reduced-motion`** and is disabled for users who request it.

### Iconography
Consistent line icons drawn inline as SVG (1.8px stroke, rounded joins) — no icon-font dependency, fully themeable, and crisp at any size.

---

## 3. Factual accuracy — placeholders

In line with the brief, **no facts about PDICT were invented**. The only verified information used is the business name, the service categories listed in the brief, the personality/value-proposition language, and the office address. Everything else that would normally require verified data is a clearly-marked, editable placeholder.

Search the project for these tokens and replace them before launch:

- `[Insert Verified Email]` — email address (currently a placeholder per your instruction)
- `[Insert Verified Phone Number]` — phone number
- `[Insert Verified Client Count]`, `[Insert Verified Project Count]`, `[Insert Verified Satisfaction %]`, `[Insert Verified Turnaround]` — homepage metrics
- `[Insert Verified Company History & Founding Date]` — About page
- `[Leader Name]` / `[Title]` / `[Short verified biography]` — About leadership
- `[Client Name]` / `[Title], [Company]` and testimonial quotes — homepage testimonials
- `[Case Study Title]` and the Objective/Challenge/Solution/Results fields — homepage & case-studies page
- `[Insert Verified Industry Specialisations & Client Sectors]` — Industries page

Placeholder areas are visually flagged with a dashed **"⚠ placeholder"** badge so nothing unverified can slip into production unnoticed. The metric counters are wired to animate (`data-count` attribute in `assets/js/main.js`) — once you have real numbers, replace the `[ — ]` text with a `<span data-count="500" data-suffix="+">` element and it will count up automatically.

---

## 4. SEO, performance & accessibility

- Unique `<title>` and meta description per page; canonical tags; Open Graph + Twitter card tags.
- **Schema.org** `ProfessionalService` JSON-LD on the homepage (includes the verified address).
- `sitemap.xml` and `robots.txt` included.
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`), labelled links, `aria` attributes on interactive elements, visible focus styles, and a reduced-motion mode.
- Lazy-loaded map iframe; fonts preconnected; zero JS dependencies for a fast first paint.
- Fully responsive, mobile-first, with a full-screen mobile menu.

> **Before launch:** replace the `https://www.pdictbusinesssolutions.co.za/` placeholder domain in the canonical tags, `sitemap.xml` and `robots.txt` with the real domain, and run Lighthouse to confirm Core Web Vitals.

---

## 5. Deploying on Shopify (later stage)

This site is intentionally **framework-free** so it can be moved onto Shopify without a rewrite. Two routes:

**A. Convert to a Shopify theme (recommended for a brochure site)**
Shopify themes use the **Liquid** templating language. Because all markup here is plain semantic HTML:
1. In a Shopify theme, place `assets/css/styles.css` and `assets/js/main.js` into the theme's `assets/` folder and reference them with `{{ 'styles.css' | asset_url | stylesheet_tag }}` and `{{ 'main.js' | asset_url | script_tag }}`.
2. Move the shared nav and footer into `sections/header.liquid` and `sections/footer.liquid` (or `snippets/`), and the page bodies into `templates/page.*.liquid` / `sections/*.liquid`.
3. Replace hard-coded text with Shopify **section settings/blocks** so the content is editable in the Shopify admin (this is also where the placeholders above become editable fields).
4. Upload the SVG logo files via the theme's `assets/` folder or Settings → Files.

**B. Headless (Shopify as backend)**
Keep this exact static front end and use Shopify's Storefront API only if/when products are added. No structural change needed for the marketing pages.

Either way, the design system in `styles.css` carries over unchanged. Keep class names intact when porting so the styles continue to apply.

---

## 6. Customising

- **Colours / spacing / radius / motion:** edit the `:root` tokens at the top of `assets/css/styles.css`.
- **Fonts:** swap the Google Fonts `<link>` in each HTML `<head>` and the `--font-display` / `--font-sans` tokens.
- **Navigation / footer:** the markup is duplicated across pages (so it works with no server). Edit each file, or centralise into Liquid sections when moving to Shopify.
- **Contact form:** `#consultation-form` currently uses a front-end demo handler. Connect it to an email service (Formspree, Basin), your own endpoint, or a Shopify contact form (`{% form 'contact' %}`) to receive submissions.

---

*Built to feel custom, premium and trustworthy — and to stay 100% factually accurate until verified content is added.*
