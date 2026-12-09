# Structured data and video cleanup: version 1.14.0

## Baseline and scope

Based on the complete approved version 1.13.0, CapitalGenerations-Full-Website-FAQ-and-Video-Update.zip. That archive was verified before extraction. This package retains every file from that archive and adds only the shared schema module and this release note. Source files, original assets, and all generated deployment files are included at the ZIP root.

This is a replacement package for the existing GitHub repository and Vercel project. Preparing this archive does not push, deploy, or submit URLs to Search Console.

## Structured data changes

1. The company entity now uses Organization instead of deprecated ProfessionalService. Its stable identifier remains https://www.capitalgenerations.com/#organization. No new local-business claims are introduced.
2. The numeric foundingDate property has been omitted. Only the founding year is established in the source configuration, so a month and day are not fabricated. The visible footer still says Established 2020. New York, NY.
3. Dedicated Service entities are added only on these existing pages:
   - /services/sdr-teams: Outsourced SDR Teams; serviceType Outsourced SDR services.
   - /services/ae-teams: Outsourced AE Teams; serviceType Outsourced account executive services.
   - /services/full-sales-teams: Full Sales Teams; serviceType Full sales team outsourcing.
   - /industries/education: Education Sales Development; serviceType Education and EdTech sales development. The existing visible page describes EdTech support.
4. Each service uses its own canonical page URL plus #service as the identifier. It includes its name, existing page description, service type, URL, provider, and mainEntityOfPage. Provider references the same company entity, rather than creating a different organization. The relevant WebPage mainEntity references its service.
5. BreadcrumbList markup is added to the 11 pages that already display breadcrumbs: Services overview, the three service pages, How It Works, Education, Results, About, Contact, FAQ, and Video. The visible navigation and JSON-LD now share one set of breadcrumb definitions. No breadcrumbs are invented for Home, Book, Privacy, or the 404 page.
6. Education's visible breadcrumb is simplified from Home > Industries > Education to Home > Education. Both former Industries and Education entries pointed to the same page; there is no separate Industries parent page.
7. Existing WebSite, AboutPage, FAQPage, and VideoObject definitions and entity references are retained. All JSON-LD remains in initial static HTML, with no browser plugin or extra download needed.
8. Existing company name, public email, phone, location, founder, logo, imagery, social profile, supported topics, and canonical domain are retained. No ratings, prices, guarantees, street address, postal code, legal name, certifications, or unsupported results are added.

## Video presentation changes

- The homepage's extra "Watch the Capital Generations introduction on its own page" paragraph is removed.
- The direct MP4 fallback is hidden on initial load. It appears in the existing live status message if the media errors or the custom play request fails. It hides again when playback starts. This uses the existing main.js error handlers without changing that script.
- Homepage video bottom padding changes from the generic section rule, clamp(76px, 9vw, 132px), to clamp(24px, 3vw, 40px). Other sections keep their existing spacing. The Dedicated reps strip retains its 25px padding.
- The original video and poster are byte identical. Native controls, click to play, inline playback, no autoplay, preload none, aspect ratio, accessibility labels, play/completion analytics, /video, footer discovery, llms.txt discovery, and the video sitemap record are retained.

## FAQs stay as approved

The dedicated /faq page remains with exactly the same 46 questions and answers in six categories. No individual FAQ sections are restored. The existing contextual category links, dropdown behavior, FAQPage question/answer data, navigation, and sitemap coverage stay intact.

## Verification completed on December 9, 2026

- npm ci and npm run validate passed: 14 pages plus 404, 15 HTML files and 62 generated files.
- Parsed every generated JSON-LD block. Confirmed exactly four Service entities, 11 BreadcrumbList entries, one FAQPage with 46 questions, and the same VideoObject on Home and /video. No conflicting entity definitions, duplicate top-level entity types within a page, malformed JSON, or unresolved internal entity references found.
- Compared the FAQ structured data with the previous release and every displayed question and answer. All match exactly. Visible breadcrumb labels match their schema; positions and URLs are consistent.
- Compared generated page markup with the previous release. Outside structured data, approved video cleanup, Education breadcrumb, and regenerated Services CSS, retained page markup is unchanged.
- All original public assets and site.config.mjs, vercel.json, src/main.js, build scripts, CSS optimization logic, server, and existing validation script are unchanged.
- The sitemap still has 14 page URLs and one video record. No route was removed.
- Browser tests passed: desktop homepage playback, desktop FAQ mouse and keyboard controls, narrow-screen FAQ controls, watch-page native playback, and no horizontal document overflow in the tested frames. Frames set to 320 and 390 CSS pixels were used; scrollbar width reduces the available document width.
- Before playback, the tested videos were paused with no buffered ranges. Native playback reached readyState 4 without a media error. The normal direct fallback was hidden.
- A temporary missing-media fixture verified that the existing error handler shows the direct link and hides the play overlay when playback fails. Temporary fixtures are not included in the final dist or archive.
- Desktop homepage video-to-strip boundary is now 40px. At the tested narrow widths the video section bottom padding is 24px. Mobile Services retains its no-backdrop-blur override.

### External validator results and limits

Google Rich Results Test was run in CODE mode using the new rendered page markup for Home, SDR, AE, Full Sales Teams, Education, FAQ, and Video. All seven returned valid items with no critical errors. Breadcrumbs were detected as valid on the tested inner pages; video was detected as valid on Home and Video. This is pre-deployment code validation, not validation of the new live deployment.

The tool's Organization results retain two optional missing address fields: streetAddress and postalCode. Those facts were not supplied and are not invented. The video's existing date-only uploadDate (2026-10-30) also has optional warnings for missing time/timezone and datetime format. The owner's approximate publication day is retained; no exact upload timestamp is invented to hide those warnings. The video items are still reported as valid.

Service, WebSite, AboutPage, and FAQPage are not all reported as separate rich-result items in this test. Their absence from Google's result cards is not proof that their Schema.org markup is invalid, nor does a valid card guarantee rich-result display. Service structure and all FAQ data were checked separately against the code, current Schema.org definitions, and rendered content.

Schema.org Validator could not be completed: opening https://validator.schema.org/ led to Google's unusual-traffic CAPTCHA. No bypass was attempted and no successful Schema.org Validator result is claimed. Repeat that tool after deployment when accessible.

Pre-deployment Google results (tool links can expire):

- Home: https://search.google.com/test/rich-results/result?id=6189FiMP-furtOR0Bp2xRg
- SDR: https://search.google.com/test/rich-results/result?id=TiLgs77Uhdznswwx8QyBww
- AE: https://search.google.com/test/rich-results/result?id=UxGK3KG30A22eup9c5IVXw
- Full Sales Teams: https://search.google.com/test/rich-results/result?id=dvyqf14k3Wue88QaizOY-A
- Education: https://search.google.com/test/rich-results/result?id=G2sRDCBNVLuU6Q76B_teuA
- FAQ: https://search.google.com/test/rich-results/result?id=nhzPHjYTP_nSC6Iei_CeHA
- Video: https://search.google.com/test/rich-results/result?id=-pT6gyMmb4bVPRGlwZCsRQ

## After deployment

1. Confirm Vercel is Ready for the newly pushed commit, then notify this chat that the update is live.
2. Compare the live homepage, service pages, Education, FAQ, and Video JSON-LD against this package. Confirm HTTP 200, canonical URLs, and indexable metadata.
3. Test those live URLs in https://validator.schema.org/ when accessible and https://search.google.com/test/rich-results. Record errors separately from optional missing-data warnings.
4. Confirm the four services reference the same Organization; foundingDate is absent; breadcrumbs match visible navigation; FAQs match the 46 visible questions; and video and sitemap references still resolve.
5. Review the homepage video and smaller gap on desktop and mobile. Confirm the direct file link stays hidden during normal use. Open an FAQ, follow a category link, and check the Education breadcrumb.
6. Use Search Console URL Inspection for changed canonical URLs to request recrawling if desired. Review results after Google recrawls. Code correctness does not establish whether Google has indexed a URL or video.

Post-deployment validation is pending because this archive has not been deployed. No production form submission, appointment booking, Search Console submission, new PageSpeed score, ranking increase, indexing guarantee, or AI visibility guarantee is claimed.
