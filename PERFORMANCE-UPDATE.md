# Capital Generations performance update

Complete replacement package based on the December 4 mobile Services release. All existing content, team members, media, blue booking banner, scheduling behavior, form integrations, analytics configuration, metadata, llms.txt, robots rules, and Vercel routing are retained.

## Changes
- Services gets a complete page-specific stylesheet, generated for all breakpoints and interactive states and embedded in its HTML. This removes its separate render-blocking stylesheet request. Other pages receive the minified full stylesheet.
- The shared header and footer use a lossless WebP conversion of the original logo. Its resolution, visible pixels, and transparency are identical. The PNG is retained for existing references.
- An invisible scroll sentinel and IntersectionObserver replace the header's synchronous scroll-position read and scroll handler. The report's main.js scrollY layout-read source is removed.
- The previous mobile Services entrance-animation and header-blur changes remain.
- CleanCSS and PurgeCSS are pinned build-only dependencies. No new browser libraries are loaded. package-lock.json supports reproducible installs. Run npm ci before a local build; Vercel's normal install/build handles these automatically.

## Verified reductions
Services CSS: 94,618 to 22,306 raw bytes, approximately 76% smaller. Compressed comparison: 15,953 to 5,608 gzip bytes (gzip level 9), approximately 65% smaller. The optimized CSS is inline rather than a separate request.
Logo: 18,486 to 9,574 bytes, approximately 48% smaller, with every visible pixel preserved.
Exact measurements and local timing samples are in docs/performance-update.json.

## Analytics diagnosis
The live Services source has only the Google Analytics tag and the site's own small script. The Google library fetched during review was 547,023 uncompressed bytes; the site's script is about 8.5 KB. The report's 75 KiB unused-JavaScript estimate cannot be explained by the site's script alone. The PDF lacks the expanded per-resource coverage breakdown, so no exact unused-byte allocation is claimed. Google Analytics code and event tracking have not been removed, delayed, or modified.

## Validation and limitations
- Clean npm ci install, production build, internal link/asset and content validator, and JavaScript syntax checks passed.
- Before/after computed styles were compared for all 388 existing Services elements at 320, 390, 760, and 1200px. The only differences were equivalent background-position normalization on controls without background images. Existing content, layout, and responsive behavior are preserved.
- Mobile navigation and its Services dropdown opened; FAQ expansion worked; the scrolled header state activated and the mobile header retained no blur.
- Mobile Contact, Book, and About pages had no broken images or horizontal overflow. The original contact form endpoint and Vitoria team entry remained. Booking had no iframe on initial load.
- All original public assets and all page copy/metadata were verified unchanged. The homepage video and booking handlers are unchanged.
- Three isolated before/after preview loads were recorded. Load-event medians were 109.8 ms before and 91.3 ms after; DOMContentLoaded medians were 71.9 ms before and 89.7 ms after. These mixed, unthrottled local desktop timings are not a mobile benchmark or a PageSpeed score. QA copies disabled analytics to avoid creating test page views; the delivered production pages retain it.
- No post-deployment PageSpeed score is claimed. After deployment, repeat the same mobile Services PageSpeed test several times and compare medians and actual metrics.

## Deploy
Extract the ZIP into your existing Capital Generations Git repository, replace matching files, keep .git, commit, and Push origin in GitHub Desktop. Keep the existing Vercel project and normal npm run build command. This package includes all source, public assets, generated dist output, and build configuration. It contains no node_modules or temporary QA pages.
