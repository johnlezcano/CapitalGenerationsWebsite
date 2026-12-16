# Insights and title update: Version 1.16.0

## Scope and preservation

Built from approved 1.15.0. All baseline files remain in the complete repository. Original public media, site.config.mjs, vercel.json and src/main.js are unchanged. Existing main page content is byte identical apart from the approved Founder and CEO title and photo alternative text on About. All existing JSON-LD is identical apart from the founder jobTitle update. Navigation/footer gain Insights, and desktop link spacing is tightened enough to accommodate it. All FAQ content, six categories and 46 answers remain unchanged. No unrelated page redesign, pricing, guarantee or company information is added.

## Published selection

The release contains 23 selected posts: 11 text publications, four single image posts, seven carousels and one single page PDF/graphic. The September 24 image is Post September 24.png. December 14 has no caption. The November 13 and November 18 spreadsheet entries use their LinkedIn publication dates of November 10 and November 13, as confirmed by John. September 16's missing caption was recovered from its original LinkedIn post.

Dates in the content collection use timestamps encoded in the supplied LinkedIn activity IDs. Publication dates display consistently in UTC; they are not replaced with the migration/build date. No modification date is invented. Add dateModified only after a meaningful content change, with the actual date/time when known.

Titles, descriptions and previews describe the supplied content. Social hashtags and decorative emoji are omitted, text extraction spacing is corrected, and original lists are formatted as lists. Source CTA links lead to the existing booking page. The request to comment FRAMEWORK explicitly refers to the original LinkedIn publication, not a nonexistent website comment feature. Readable transcripts preserve substantive slide and graphic content; decorative dashboard example numbers are not promoted into new company performance claims.

See INSIGHTS-CONTENT-INVENTORY.md for all titles, dates, formats, previews and permanent URLs.

## Architecture and future additions

src/insights/posts.json is the sole publication collection. src/insights.mjs generates the listing, pagination, individual articles and three most recent other publications. A new entry and its local assets automatically update every generated component, sitemap.xml and the published Insights list in llms.txt. No changes to navigation or individual page components are required for each new article.

Required post fields: slug, title, datePublished, description, preview and body. seoTitle is optional when a shorter search title is useful. linkedinUrl is optional for original website content. dateModified is optional and must reflect a real edit. body contains paragraph, heading (level 2 or 3), list and quote blocks. Related service links are optional and contextual. Follow an existing entry for the exact structure. Keep slugs stable after publication.

Media is optional. Image/carousel entries contain local slide URLs, dimensions, alternative text, optional responsive variants, a thumbnail, social sharing image and readable transcript blocks. A PDF URL enables inline viewing and open/download links. Video entries support local src, poster, dimensions and MIME type, with native controls, preload none and no autoplay. No videos were supplied in this initial selection.

Media source assets belong under public/assets/insights/<article-slug>/. The build copies them into dist/assets/insights. Graphics preserve their complete content with contain sizing, rather than cropped headlines. Text publications use a branded card treatment and the existing brand social image. The two supplied PowerPoint decks are hosted as exported PDF documents plus slide images. No temporary LinkedIn media URL is required. No original Office editing files or raw spreadsheet/ZIP backups need to be published.

## Crawling and structured data

Forty indexable pages are generated: 14 existing pages, /insights, /insights/page/2, /insights/page/3 and 23 articles. The separate 404 remains noindex and excluded from the sitemap. Each archive has its own canonical and links to real article HTML. Load More enhances ordinary links, so JavaScript is not necessary to discover older publications.

Each article contains its complete text, readable media transcript where applicable, original publication date, Capital Generations publisher, breadcrumb navigation, optional LinkedIn attribution in a new tab and existing sales CTA. Article and breadcrumb JSON-LD, unique search title and description, canonical, article Open Graph tags, Twitter metadata and sharing images are generated. Existing robots permissions, video sitemap entry, canonical host and other SEO settings remain intact.

The sitemap includes the new landing page, archives and every article. Article lastmod uses its actual modified timestamp when supplied, otherwise its original publication date. llms.txt retains all original sections and automatically adds the publication links and summaries. No special GEO/AEO widget, API, extra account or subscription is required.

## Tracking

- Existing GA4 page_view events cover landing, archive and article views. No duplicate article view event is added.
- insights_card_click is delegated once, including cards appended by Load More, with the article slug and target URL.
- insights_linkedin_click uses the existing shared tracking handler.
- insights_pdf_download uses the existing shared handler on the download link.
- Sales CTAs reuse book_call_cta, book_call_header and book_call_footer. Existing conversion tracking is unchanged.
- GA4 Enhanced Measurement may independently retain its standard click/file_download events; no duplicate standard event is manually emitted.

## Performance and accessibility

No new npm dependencies. Insights CSS and JS are loaded only on the new Insights pages. The existing Services inline CSS optimization and mobile behavior are retained. Images have explicit dimensions and responsive variants; cards and later slides use lazy loading. PDFs load inside an iframe only after opening their viewer. Original PDF links remain available even without JavaScript or native PDF support.

The grid defines three desktop, two tablet and one mobile column. Cards have consistent frames and row heights. Carousel buttons, indicators, keyboard navigation, native swipe/scroll and reduced motion are supported. All slide and graphic transcripts exist in initial HTML inside accessible details elements. Controls have labels and focus styles. Article breadcrumbs use appropriate contrast on the light header. Source inspection covers the responsive rules; see the interactive testing limit below.

## Verification and limits

- npm ci and npm run validate passed with the unchanged dependency set.
- Validated 41 HTML files and 229 generated files, including local links, media references, responsive image URLs, unique metadata, correct dates, publisher/breadcrumb relationships, recent recommendations and sitemap coverage.
- Ordinary-link discovery starting at /insights reaches every selected article without executing JavaScript.
- Local HTTP checks returned 200 for listing/archive/article pages, PDF (application/pdf), Services, Book, FAQ, Video, robots.txt, llms.txt and sitemap.xml; a nonexistent page returned 404.
- All original public assets and integration configuration match 1.15.0. Existing page main content and structured data preservation checks passed with only the approved title replacements.
- Inspected generated thumbnails and media integrity. The final archive is checked for all expected files, valid CRCs and exact source bytes.
- Google's Rich Results Test CODE mode passed a representative new article schema fixture: four valid items, including Articles and Breadcrumbs, with no critical errors. Existing Organization noncritical issues remain. This is a code/schema test, not a deployed URL test or an indexing guarantee.
- Result: https://search.google.com/test/rich-results/result?id=mFv57f-VFRR_DNo59e7WoA
- Google Article reference: https://developers.google.com/search/docs/appearance/structured-data/article
- Crawlable pagination reference: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
- The cloud browser could not connect to the local website preview. No interactive desktop/mobile visual pass, media control pass or Lighthouse score is claimed for this release. Review those after deployment.
- Schema.org Validator and production URL inspection have not been rerun in this release. Earlier schema validation details remain in SCHEMA-AND-VIDEO-UPDATE.md.

## After uploading

Use the existing GitHub Desktop and Vercel workflow in UPLOAD-TO-GITHUB.txt. No repository settings, tokens or external services need to be added. After Vercel is Ready, review the desktop/mobile navigation, nine cards and Load More, an image-only article, a text article, a carousel, a PDF, About, Services, Book, FAQ and Video. Inspect the live sitemap and representative Insights URLs in Search Console. Search engines choose crawl/index timing and rich result display; structured data does not guarantee rankings or AI citations.
