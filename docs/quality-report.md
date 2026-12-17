# QA Report: Version 1.16.1

- Build and validation passed: 40 indexable pages plus custom 404, 41 HTML files and 229 generated files.
- All 23 existing Insights articles, original media and publication dates are retained.
- Six portrait carousels have proportionally sized, centered frames; the landscape carousel keeps its wide frame.
- The landing/archive H1 is Insights.
- All seven PDF articles retain their slides/images with one Open PDF in a new tab link. Extra iframe and download controls are absent.
- All 12 collapsed media transcripts are identical to 1.16.0.
- JSON-LD, canonical URLs and meta descriptions are unchanged on all pages.
- The 15 non-Insights pages are byte identical to 1.16.0.
- Site/Vercel configuration, original public assets, global JS/CSS, FAQ content, booking and video are unchanged.
- Source/calculation checks cover mobile, tablet and desktop sizes. Browser visual testing remains pending because the cloud browser could not reach the local preview.

See INSIGHTS-DISPLAY-UPDATE.md for exact implementation and verification scope.
