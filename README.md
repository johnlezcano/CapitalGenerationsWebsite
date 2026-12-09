# Capital Generations Website

Version **1.14.0**. Complete replacement repository for the existing GitHub and Vercel website at https://www.capitalgenerations.com.

This is a static Node.js website. Build tools generate 14 pages plus a custom 404 page into `dist/`. There is no database or CMS. CSS optimization uses the same two build dependencies, installed with `npm ci`. No runtime dependency or additional browser script is introduced.

## This release

Updates company structured data to Organization, removes the numeric foundingDate without inventing a complete date, and adds four Service entities with provider references. Adds BreadcrumbList markup to the 11 pages that have visible breadcrumbs. Visible and structured breadcrumbs use the same definitions, with Education simplified to Home > Education.

Removes the extra homepage link beneath the video, shows the direct video link only after a playback failure, and reduces bottom padding specifically on the homepage video section. The dedicated watch page, footer link, native player, original video, poster, and video sitemap record remain.

The dedicated FAQ page is retained with all 46 questions in the same six categories. Questions, answers, accordion controls, category links, and FAQ structured data are unchanged.

See `SCHEMA-AND-VIDEO-UPDATE.md` for exact changes, verification results, validator limitations, and the live checks after deployment. Google Rich Results Test code tests returned valid items without critical errors on the seven tested pages. Schema.org Validator was blocked by an unusual-traffic CAPTCHA, so a pass from that tool is not claimed.

All original media, branding, service content and metadata, team profiles, contact integrations, booking setup, analytics, redirects, and mobile Services performance work remain. The LinkedIn Insights project is not part of this release. Structured data does not guarantee indexing, rankings, rich results, or AI citations.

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

The local server address is http://127.0.0.1:4173. Rebuild after source changes. `npm run validate` rebuilds and checks output files, integrations, metadata, heading counts, internal references, approved public copy, and team profiles.

## Repository structure

- `src/content.mjs`: page content and metadata
- `src/schema.mjs`: Service markup and shared visible/structured breadcrumb definitions
- `src/faq.mjs`: consolidated FAQ content, categories, and accordion markup
- `src/video.mjs`: shared video metadata and player markup
- `src/components.mjs`: shared HTML components
- `src/template.mjs`: document structure, navigation, footer, schema, and Google tag
- `src/styles.css`: responsive styling
- `src/main.js`: browser interactions and event tracking
- `public/`: all source media and static assets, including `public/llms.txt`
- `scripts/`: build, CSS optimization, validation, and local server
- `dist/`: complete generated website
