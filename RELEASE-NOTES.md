# Capital Generations Website 1.13.0

Full replacement repository with the consolidated FAQ page and video indexing preparation. Includes all source, public media, and generated dist files.

- /faq: 46 native expandable questions in six categories, with all 15 supplied questions included.
- Ten previous FAQ sections replaced by contextual links to the central page.
- /video: dedicated watch page for the original introduction video.
- Video source and thumbnail available without a click, with preload none and no autoplay.
- VideoObject metadata, central FAQ schema, canonical URLs, internal links, and sitemap coverage.
- Existing service SEO changes, branding, assets, team, booking flow, contact integrations, analytics, and mobile Services performance work retained.

See FAQ-VIDEO-UPDATE.md for details and the Search Console steps after deployment. Google makes the final indexing decision. Production deployment has not been performed by this archive preparation task.

## Verification

- Build and repository validation passed for 15 HTML files and 62 generated website files.
- Verified 46 unique questions with matching HTML and structured data, all 15 supplied questions, category anchors, and removal of the ten local FAQ sections and their FAQ schema.
- Verified 14 indexable sitemap URLs, one video sitemap record, canonical URLs, crawl permissions, and native players with source/poster in the initial HTML.
- Compared retained source media, team grid, result numbers, booking configuration, contact details, GA4 configuration, and prior service metadata with the previous complete build.
- Browser checks passed for desktop FAQ click and keyboard controls, mobile FAQ controls, native video playback on Home and /video, mobile navigation to FAQs, and topic links.
- Narrow iframe viewports at 320 and 390 pixels and desktop iframe widths of 1110 and 1280 pixels showed no horizontal document overflow for the tested pages.
- Before play, all three tested video elements were paused with readyState 0 and no buffered ranges. Both tested playback paths reached readyState 4 with a 1920 pixel video frame and no media error.
- Mobile Services retained its backdrop blur override.
- No production form submission, production deployment, Search Console submission, or new PageSpeed score is claimed.
