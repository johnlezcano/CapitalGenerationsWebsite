# Capital Generations Website

Version **1.16.0**. Complete replacement repository for the existing GitHub and Vercel website at https://www.capitalgenerations.com.

This static Node.js website generates 40 indexable pages plus a custom 404: the 14 existing pages, 23 individual Insights articles, and three Insights listing/archive pages. All source files, managed media and generated output are included. Existing build dependencies are unchanged.

## This release

- Adds Insights after About and before FAQs in desktop/mobile navigation, plus the Company footer link.
- Adds the article grid, nine publications per page, Load More with crawlable archive links, and one reusable article template.
- Publishes only the 23 selected LinkedIn posts, with locally hosted graphics, carousel slides and PDFs.
- Includes readable media transcriptions in the original HTML, article and breadcrumb structured data, canonical and social metadata, and sitemap/llms.txt updates.
- Updates John Lezcano to Founder and CEO in visible copy, alternative text and shared organization structured data.
- Retains the FAQ page and its 46 answers, section spacing, Nicole portrait crop, original media, booking, analytics, contact integrations, redirects and mobile Services performance work.

See INSIGHTS-UPDATE.md for implementation, tracking and verification. INSIGHTS-CONTENT-INVENTORY.md lists every publication, title, date, URL and preview.

## Upload to the existing repository

Follow UPLOAD-TO-GITHUB.txt. Extract the ZIP and copy all its contents into the local repository shown by GitHub Desktop, replacing matching files. Commit and Push origin to the branch connected to Vercel. The archive has no enclosing parent folder. Preserve the existing .git folder.

Vercel settings remain npm run build, output dist, clean URLs and the existing legacy redirects. No new accounts, database, API tokens, CMS or subscriptions are required.

## Local use

Requires Node.js 20.9 or newer and npm.

```bash
npm ci
npm run validate
npm start
```

Local server: http://127.0.0.1:4173. Rebuild after changing source. Validation checks metadata, headings, links, media, content, contact integrations, page discovery, schema relationships, dates, recommendations and sitemap coverage.

## Repository structure

- src/insights/posts.json: central article content and media references. Add an entry here plus its local media to publish a future article.
- src/insights.mjs: reusable cards, articles, carousels, PDF viewer, archive pages and structured data.
- src/insights.css and src/insights.js: styling/interactions loaded only on Insights pages.
- public/assets/insights/: approved hosted media and PDF files.
- src/content.mjs: existing page content and metadata.
- src/schema.mjs: services and shared visible/structured breadcrumbs.
- src/faq.mjs: unchanged dedicated FAQ content.
- src/video.mjs: existing introduction metadata and players.
- src/components.mjs and src/template.mjs: shared components, navigation, footer, metadata, schema and Google tag.
- src/styles.css and src/main.js: existing global styling and interactions. Global JS is unchanged; desktop nav spacing accommodates Insights.
- public/: original assets and llms.txt source.
- scripts/: build, optimization, validation and local server.
- dist/: complete generated website, rebuilt automatically by Vercel.

The build automatically updates Insights listings, ordering, individual pages, recent recommendations, sitemap.xml and published article links in llms.txt. There is no LinkedIn API dependency.
