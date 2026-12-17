# Capital Generations Website

Version **1.16.1**. Complete replacement repository for the existing GitHub and Vercel website at https://www.capitalgenerations.com.

This static Node.js website generates 40 indexable pages plus a custom 404: the 14 existing pages, 23 individual Insights articles, and three Insights listing/archive pages. All source files, managed media and generated output are included. Existing build dependencies are unchanged.

## This release

- Centers portrait carousels and sizes their frame to the slide proportions on desktop, tablet and mobile.
- Changes the Insights landing/archive heading to Insights.
- Keeps every slide/image in its article and only one PDF action: Open PDF in a new tab.
- Removes the extra embedded PDF viewer and separate Download PDF link, with their unused viewer code.
- Preserves all collapsed graphic/slide text, article content, media, metadata, schema and indexing configuration.

See INSIGHTS-DISPLAY-UPDATE.md for this patch and verification scope. INSIGHTS-CONTENT-INVENTORY.md lists the existing 23 articles. INSIGHTS-UPDATE.md describes the original 1.16.0 implementation; its embedded PDF viewer and download-button notes are superseded by this patch.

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
- src/insights.mjs: reusable cards, articles, carousels, PDF link, archive pages and structured data.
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
