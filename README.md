# Capital Generations Website

Version **1.12.0**. Complete replacement repository for the existing GitHub and Vercel website at https://www.capitalgenerations.com.

This is a static Node.js website. Build tools generate 12 pages plus a custom 404 page into `dist/`. There is no database or CMS. CSS optimization uses two build dependencies, installed with `npm ci`. No runtime dependency or new browser script was added in this release.

## This release

Applies the approved SEO document suggestions to five meta descriptions, the homepage title, service wording, and contextual internal links. See `SEO-UPDATE.md` for the complete list. Existing heading structure, design, and mobile performance improvements are retained.

The full package includes all existing images, team portraits, the 60 second introduction video, booking banner, llms.txt, contact form, Google Analytics, navigation, and responsive styles. The LinkedIn Insights project is not part of this release.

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

The Services overview keeps its page specific inline CSS, mobile reveal and header treatment, and WebP logo. Other pages retain the optimized shared stylesheet. The video and booking iframe keep their existing loading behavior. This release adds text and internal links, with no new media, browser scripts, or external integrations.
