# Capital Generations Website

Version **1.13.0**. Complete replacement repository for the existing GitHub and Vercel website at https://www.capitalgenerations.com.

This is a static Node.js website. Build tools generate 14 pages plus a custom 404 page into `dist/`. There is no database or CMS. CSS optimization uses two build dependencies, installed with `npm ci`. No runtime dependency or new browser script was added in this release.

## This release

Creates a consolidated `/faq` page with 46 native expandable questions in six categories, including all 15 supplied questions. Removes the ten individual FAQ sections and their FAQ schema, replacing each with a contextual category link. All answers remain in the page HTML without requiring JavaScript.

Creates `/video`, a dedicated watch page for the existing introduction video. The watch page and homepage include a visible native video element with the source and thumbnail in the initial HTML, no autoplay, and `preload="none"`. The homepage retains its custom play button when JavaScript is available, with native controls as the fallback. Shared VideoObject metadata uses the owner's estimated publication date of October 30, 2026, and the measured file duration of 58.944 seconds.

Both new pages have titles, descriptions, canonical URLs, crawl permissions, internal links, and sitemap entries. The sitemap contains video metadata for the watch page. See `FAQ-VIDEO-UPDATE.md` for the full scope and post-deployment Search Console steps.

All existing media, team profiles, branding, booking configuration, contact form, analytics, redirects, and prior SEO copy remain included. The LinkedIn Insights project is not part of this release. Google decides whether and when to index each page or video.

## Upload to the existing repository

Follow `UPLOAD-TO-GITHUB.txt`. Extract the ZIP, then copy its contents into the local repository shown by GitHub Desktop, replacing matching files. Commit and Push origin to the branch connected to Vercel. The archive has no extra parent folder.

Vercel settings:

- Build command: `npm run build`
- Output directory: `dist`
- Clean URLs and legacy redirects: retained in `vercel.json`

## Local use

Requires Node.js 20.9 or newer and npm.

```bash
npm ci
npm run validate
npm start
```

The local server address is http://127.0.0.1:4173. Rebuild after source changes. `npm run validate` rebuilds and checks the generated output, required integrations, metadata, heading counts, internal references, approved public copy, and team profiles.

## Repository structure

- `src/content.mjs`: page content and metadata
- `src/faq.mjs`: consolidated FAQ content, categories, and accordion markup
- `src/video.mjs`: shared video metadata and player markup
- `src/components.mjs`: shared HTML components
- `src/template.mjs`: document structure, navigation, footer, schema, and Google tag
- `src/styles.css`: responsive styling
- `src/main.js`: browser interactions and event tracking
- `public/`: all source media and static assets, including `public/llms.txt`
- `scripts/`: build, CSS optimization, validation, and local server
- `dist/`: complete generated website
- `site.config.mjs`: production contact details and integrations
- `vercel.json`: deployment settings and redirects
- `docs/`: retained project documentation

## Production integrations retained

- Canonical domain: https://www.capitalgenerations.com
- Email: contact@capitalgenerations.com
- Phone: +1 631 877 1393
- WhatsApp: https://wa.me/16318771393
- GA4: `G-RGYQXFRE1W`
- Formspree: https://formspree.io/f/xjybazzn
- Booking page: `/book/`, using the existing Microsoft Bookings configuration
- LinkedIn: https://www.linkedin.com/company/capital-generations

The build generates `/sitemap.xml` and `/robots.txt`, and copies `/llms.txt`. Their presence does not by itself confirm Google's indexing status. Search Console verification and submission are managed separately from this code.

## Performance retained

The Services overview keeps its page specific inline CSS, mobile reveal and header treatment, and WebP logo. Other pages retain the optimized shared stylesheet. The booking iframe retains its existing click-to-load behavior. Video players expose their source from the start while discouraging advance media download with `preload="none"`. No additional media, third-party scripts, or external integrations are added. The local server also recognizes WebP and MP4 MIME types and honors optional `--host` and `--port` arguments.
