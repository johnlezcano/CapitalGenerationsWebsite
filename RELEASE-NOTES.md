# Capital Generations Website 1.16.1

Complete replacement build based on the approved 1.16.0 Insights and CEO release.

- Portrait carousels use the correct proportions and automatic horizontal centering at every screen width.
- Each slide fills a stable frame with contain fitting and an explicit center position. Full slide content remains visible.
- Landscape carousels retain their wide presentation.
- The landing/archive heading is now Insights. Existing SEO titles, descriptions and schema remain unchanged.
- Original slides and graphics remain displayed in each article. The only PDF action is Open PDF in a new tab.
- The extra embedded PDF viewer and separate download action are removed, including unused viewer JavaScript/CSS.
- Collapsed graphic/slide transcriptions stay unchanged in the crawlable HTML.
- All 23 articles, original media, Founder and CEO title, analytics, booking, FAQs and other pages are preserved.

Build validation passed for 41 HTML files and 229 generated files. Preservation checks confirm identical content/media, identical JSON-LD on every page, unchanged canonical/meta descriptions, and exactly one PDF action in each of the seven PDF articles. Source-based sizing calculations cover mobile, tablet and desktop widths. These are not an interactive browser rendering test: the cloud browser could not reach the local preview.

See INSIGHTS-DISPLAY-UPDATE.md and UPLOAD-TO-GITHUB.txt. Deploy through the existing GitHub Desktop/Vercel workflow; no settings, API access or new dependency is required.
