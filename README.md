# Capital Generations Website

Version **1.15.0**. Complete replacement repository for the existing GitHub and Vercel website at https://www.capitalgenerations.com.

This static Node.js website generates 14 pages plus a custom 404 into dist. The same two build dependencies are installed with npm ci. No new dependency or browser script is introduced.

## This release

- Reduces standard section padding by roughly 25 to 30 percent and adjusts hero minimum heights to avoid retaining excess blank space.
- Makes all ten FAQ reminder strips compact, with 12px above and below their content.
- Corrects Nicole Ortega's portrait framing inside the existing card using a targeted CSS crop. Original photographs are unchanged.
- Preserves the dedicated FAQ page's HTML, layout, all 46 questions and answers, categories, and accordion controls.
- Preserves structured data, prior SEO changes, original media, colors, content, integrations, analytics, booking setup, and the mobile Services optimizations.

See SPACING-PHOTO-UPDATE.md for exact changes, verification, limits, and the post-deployment review. The previous structured data and video release is documented in SCHEMA-AND-VIDEO-UPDATE.md. No FAQ content expansion or LinkedIn Insights feature is included.

## Upload to the existing repository

Follow UPLOAD-TO-GITHUB.txt. Extract the ZIP and copy all its contents into the local repository shown by GitHub Desktop, replacing matching files. Commit and Push origin to the branch connected to Vercel. There is no extra parent folder in the archive.

Vercel settings remain:

- Build command: npm run build
- Output directory: dist
- Clean URLs and legacy redirects: retained in vercel.json

## Local use

Requires Node.js 20.9 or newer and npm.

```bash
npm ci
npm run validate
npm start
```

Local server: http://127.0.0.1:4173. Rebuild after changing source. Validation checks generated output, required integrations, metadata, heading counts, internal references, approved copy, and team profiles.

## Repository structure

- src/content.mjs: page content and metadata
- src/schema.mjs: services and shared visible/structured breadcrumb definitions
- src/faq.mjs: dedicated FAQ content, categories, and accordions
- src/video.mjs: shared video metadata and native players
- src/components.mjs: shared HTML components
- src/template.mjs: document structure, navigation, footer, schema, and Google tag
- src/styles.css: responsive styling and targeted spacing/photo overrides
- src/main.js: existing browser interactions and event tracking
- public/: all source media and static assets, including llms.txt
- scripts/: build, CSS optimization, validation, and local server
- dist/: complete generated website

Build and preservation checks passed. A fresh interactive browser visual check was not available in this turn and is not claimed. Production deployment and live validation follow upload.
