# Insights display update: 1.16.1

## Approved changes

1. Center portrait carousels on desktop, tablet and mobile, preserving complete slides without cropping text.
2. Shorten the main Insights landing/archive heading to Insights.
3. Retain the slide/image viewer in each article, with just one PDF link: Open PDF in a new tab. Remove the extra embedded PDF viewer and separate Download PDF button.
4. Keep the collapsed graphic/slide text exactly as it was for crawlable content.

## Implementation

The reusable article renderer detects a portrait cover from its width/height. A portrait modifier constrains the frame width using the original aspect ratio, available content width, the existing 780px maximum media height and 78svh viewport height limit. Auto inline margins center the entire frame. The slide track has an explicit width, and each image is contained and explicitly centered inside its own positioned slide frame. This avoids intrinsic image dimensions determining the flex track's cross size. Slides retain their complete images and original alternative text. Swipe/scroll, arrows, keyboard controls and indicators are retained. Landscape carousels keep their wide layout.

The PDF helper now emits one ordinary local PDF link with target blank and noopener/noreferrer. No PDF iframe or document disclosure is generated. The removed PDF viewer's event listener and unused CSS have been deleted. The remaining link uses the shared analytics handler with insights_pdf_open. It does not falsely emit the retired insights_pdf_download event. Other analytics/conversion behavior is unchanged.

Only the visible listing H1 is shortened. Article SEO titles, descriptions, canonical URLs, Open Graph tags, structured data, original publication dates and body content remain intact. No changes are made to FAQ content or schema, booking, service pages, homepage video, team titles/photos or the public media files.

## Verification

- npm ci and npm run validate passed with unchanged build dependencies.
- 41 HTML files and 229 generated files passed validation; all 23 articles and three archives remain discoverable through normal links and the sitemap.
- Six portrait carousels receive proportional, centered frames. The one landscape carousel retains its wide frame.
- Portrait sizing calculations cover widths 320, 390, 768, 1024, 1280 and 1440. Center margins match and the modeled frame fits the available width and height limit.
- All seven PDF articles have exactly one PDF action, pointing to the same hosted PDF in a new tab, and retain their original slide/image viewers.
- All 12 graphic/slide transcription disclosures are identical to 1.16.0, including their collapsed state and crawlable text.
- The central article content JSON and every original public asset are byte identical to 1.16.0.
- JSON-LD is identical on all 41 pages. Canonical URLs and meta descriptions are unchanged.
- All 15 existing non-Insights HTML pages are byte identical to 1.16.0.
- site.config.mjs, vercel.json, global JS/CSS, FAQs, video configuration and document template are unchanged.
- The cloud browser could not connect to the local preview. The sizing checks are source/calculation checks, not an interactive desktop/tablet/mobile visual pass. Check the deployed portrait viewer and navigation controls after upload. No new Lighthouse score is claimed.
- No new Google Rich Results or Schema.org Validator run is claimed: schema is unchanged. The previous Article code validation result remains documented in INSIGHTS-UPDATE.md.
- The complete ZIP is checked for file completeness, CRC integrity and exact source-file bytes before delivery.

## Upload

Replace the contents of the existing GitHub Desktop repository with this full build, preserving its .git folder. Commit and Push origin. Existing Vercel settings remain unchanged. All baseline files and media are included; nothing needs to be manually deleted for this patch. Vercel regenerates dist through npm run build.
