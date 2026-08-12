# Spotlight — Agency Website

A premium, animated static site for Spotlight (futuristic media & marketing agency), built to be discoverable by traditional search engines **and** AI-driven answer/generative engines (SEO, AEO, GEO, LLMO). Pure HTML/CSS/JS — no framework, no build step.

## File structure
**Everything is flat — all files sit together in one folder, no subfolders.** GitHub's drag-and-drop web uploader often fails to preserve nested folders, which silently breaks every relative path on the page. Flat files remove that failure mode entirely.

```
index.html
style.css
main.js
robots.txt          crawler rules — explicitly allows AI/answer-engine bots
sitemap.xml          tells search engines what to index
llms.txt             plain-language site summary for AI assistants (LLMO)
logo-full.png        full lockup (fixture + wordmark + tagline)
logo-mark.png        spotlight fixture icon only — hero visual
logo-wordmark.png    "SPOTLIGHT" + star, no tagline — nav bar + footer
favicon-32.png
favicon-180.png      apple-touch-icon
favicon-512.png
README.md
```

Select **all 13 files at once** and drag them into GitHub together so they land side by side at the repo root. Don't nest any of them in a `css`, `js`, or `images` folder.

## What's new in this build

### Enhanced features
- **New "At a Glance" section** — a quick-facts block right after the hero: services, operating model, integrations, monitoring. Answers "what is Spotlight" in one scannable place.
- **Accessibility pass** — skip-to-content link, visible focus outlines on every interactive element, landmark labels, proper alt text on every image, 44×44px touch targets, `aria-expanded` on the mobile menu.
- **Performance** — explicit width/height on every image (prevents layout shift), below-the-fold images lazy-load.
- **Verified mobile responsiveness** — zero horizontal overflow tested at 320px, 375px, 414px, and 768px (from the smallest iPhone SE up through tablet).
- Everything from the previous build still here: sticky nav with scroll progress, animated stat counters, 4 service cards, process rail, 6-item platform features grid, FAQ accordion, contact form validation, global cursor-spotlight effect.

### Keyword strategy
Target phrase throughout: **"AI marketing agency"**, plus the four service-line variants (AI PR agency, creative production agency, influencer marketing agency, AI digital marketing). These appear naturally in the title tag, meta description, hero eyebrow, service card copy, and two new FAQ entries — not stuffed, just present everywhere a real visitor or search engine would look first. A `meta name="keywords"` tag is included too, though be aware Google and Bing both ignore it for ranking now — it's harmless, not a real ranking lever. The actual keyword work lives in the title, description, headers, and body copy.

### SEO / AEO / GEO / LLMO
| | What it is | What we did |
|---|---|---|
| **SEO** | Traditional search (Google, Bing) | Canonical URL, robots meta, full Open Graph + Twitter Card tags, semantic HTML, one clean H1→H2→H3 hierarchy, `sitemap.xml`, `robots.txt` |
| **AEO** | Answer engines (Google's AI Overviews, voice assistants) | `FAQPage` structured data matching the visible FAQ content exactly, direct-answer style copy ("Spotlight is a futuristic media and marketing agency that...") |
| **GEO** | Generative engines (ChatGPT/Perplexity/etc. citing web content) | `AdvertisingAgency` + `Service` JSON-LD schema describing exactly what Spotlight offers, fully static HTML content (nothing hidden behind JS rendering, so crawlers see everything) |
| **LLMO** | LLMs training on / retrieving from the open web | `llms.txt` — an emerging plain-markdown standard that summarizes the site for AI assistants — plus `robots.txt` explicitly allows GPTBot, ClaudeBot, Google-Extended, PerplexityBot, and others |

**Before this goes live, update these placeholders:**
- Every `https://www.spotlightagency.com/` reference (in `index.html`'s `<head>`, `robots.txt`, `sitemap.xml`, and `llms.txt`) — swap in your real domain once you have one. Until then this can go live on your `.vercel.app` URL fine; search engines just won't fully trust the canonical/schema URLs until they match the live domain.
- `hello@spotlightagency.com` — replace with your real inbox everywhere it appears.
- The `sameAs` social links aren't in the schema yet since Instagram/LinkedIn are still placeholder `#` links in the footer — once those are real, add a `"sameAs": ["https://instagram.com/...", "https://linkedin.com/..."]` array to the `AdvertisingAgency` JSON-LD block in `index.html`.

## Run it locally
Open `index.html` directly in a browser, or serve it:
```bash
npx serve .
```

## Deploy to Vercel

**CLI (fastest)**
```bash
npm i -g vercel
cd this-folder
vercel        # preview deploy
vercel --prod # production
```

**Dashboard**
1. Push this folder to a GitHub repo (all files flat at root).
2. Vercel → **Add New Project** → import the repo.
3. Framework preset: **Other**. Build command: none. Output directory: `.`
4. Deploy.

## Wiring the contact form
`main.js` currently only validates and shows a success message client-side — nothing is actually sent. To receive real submissions, either:
- Point it at **Formspree** or a similar form-endpoint service, or
- Add a `/api/contact.js` Vercel serverless function and `fetch()` it from the submit handler.

## Editing
- Copy lives in `index.html` — plain markup, easy to hand-edit.
- Colors/type/spacing are CSS custom properties at the top of `style.css`.
- To swap the logo: replace `logo-full.png`, `logo-mark.png`, and `logo-wordmark.png` (keep the same filenames) with new exports at the same aspect ratios.
