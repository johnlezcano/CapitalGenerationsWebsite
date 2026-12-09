# FAQ and video update: version 1.13.0

Historical release notes. Version 1.14.0 retains the dedicated FAQ and video pages but changes the homepage links, fallback visibility, spacing, and schema as documented in SCHEMA-AND-VIDEO-UPDATE.md.

Complete replacement build based on CapitalGenerations-Full-Website-SEO-Update.zip. Source, original assets, and generated deployment files are included at the archive root.

## Consolidated FAQs

- New public route: /faq
- 46 questions organized into General and getting started (17), SDR teams and prospecting (9), Account executive teams (4), Full sales teams (5), Education sales (5), and Management, results, and reporting (6).
- Includes all 15 supplied questions and the reviewed answers. The question about internal versus outsourced teams uses the site's existing dash free prose style.
- Consolidates overlapping existing questions; preserves distinct questions on tools, education markets, buyer roles, seasonality, process, coaching, reporting, and contacting the company.
- Native details/summary accordions have keyboard support and plus/minus indicators. Every answer is present in initial HTML. JavaScript is not required to open or read answers.
- Topic links jump to each category. Related links connect the answers to relevant service pages.
- Removes individual FAQ sections from Home, Services overview, SDR Teams, AE Teams, Full Sales Teams, How It Works, Education, Results, About, and Contact. Each now has a small contextual link to the appropriate FAQ category.
- FAQPage structured data appears only on /faq and matches the displayed questions and answers.
- The page has a unique title and description, a canonical URL, crawl permissions, navigation and footer links, sitemap coverage, and an llms.txt link.
- FAQ schema does not promise Google FAQ rich results, which Google restricts to certain authoritative health and government websites. It also does not guarantee page indexing.

## Video

- New public watch route: /video
- The same original MP4 and thumbnail are reused. No new media files, compression, re-encoding, or third-party video service.
- The native video element is visible and includes its source and poster in initial HTML on both Home and /video. No user action is needed to expose the file URL. Playback still requires the visitor to press play.
- Both players use no autoplay, preload none, fixed aspect ratio, native controls, mobile inline playback, and a direct file fallback. preload none is a browser hint; the browser retains control of its fetching behavior.
- The homepage's custom play control overlays the native poster when JavaScript is available. Without JavaScript, native playback controls remain usable.
- The watch page puts one prominent player immediately after its title and brief introduction. Its primary purpose is viewing the video.
- Shared VideoObject metadata includes name, description, stable file URL, stable thumbnail URL, publisher, publication date, and measured duration.
- Publication date: 2026-10-30, the owner's approximate date. This is not asserted to be a verified timestamp or changed to the deployment date.
- File duration measured with ffprobe: 58.944 seconds, represented as PT58.944S in schema. The video sitemap records 59 whole seconds. Existing public references to the approximately one minute introduction remain.
- The main sitemap includes one video record on the dedicated watch page. The homepage links to /video; the footer and llms.txt also link to it.

Google may continue to label the homepage video as supplementary content or not on a watch page. That is not a reason to convert the company homepage into a video-only page. /video is the dedicated video indexing target. Markup and the watch page establish technical eligibility, not guaranteed indexing or rich results.

## Existing setup retained

- All previous service copy and metadata changes
- Original branding, logos, media, banner, founder profile, and team photos
- Team order, including Vitoria after Aline in the six-person grid
- Microsoft Bookings URL and click-to-load iframe behavior, mobile direct link, and fallback
- Formspree, public email, phone, WhatsApp, LinkedIn, and Google Analytics
- Services overview's page specific inline CSS, mobile header treatment, and reveal optimization
- Existing canonical domain and redirects; the nine alternate URLs reported in Search Console remain intentional redirects
- Sitemap and robots.txt behavior, with the new routes included

## After deployment

1. Confirm Vercel reports Ready for the newly pushed commit.
2. Review /faq, open and close answers, and follow a topic link from a service page.
3. Test playback on Home and /video. Neither should autoplay.
4. Confirm /sitemap.xml contains /faq, /video, and the video entry, and that Search Console can read the submitted sitemap.
5. Inspect the final HTTPS www URLs for /faq and /video in Search Console. Use Test live URL to check accessibility and rendered content.
6. Request indexing for the new pages and the changed homepage, within Google's submission limits.
7. After Google recrawls, review Page indexing and Video indexing. Assess the dedicated /video URL, not just the supplementary homepage video.
8. Leave the existing alternate-domain and trailing-slash redirects in place. Page with redirect is expected for those alternate addresses.

No GitHub push, production deployment, or Search Console submission has been performed by preparing this archive.
