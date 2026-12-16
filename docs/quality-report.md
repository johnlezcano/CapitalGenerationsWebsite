# QA Report: Version 1.16.0

- Complete replacement based on approved 1.15.0.
- 40 indexable pages plus custom 404; 41 HTML files and 229 generated files pass validation.
- Only the 23 selected publications are included, with confirmed dates and media choices.
- Original main page content is preserved except the approved About title/alternative text update.
- Existing schema is preserved except Founder and CEO; the new articles have BlogPosting, breadcrumb and publisher relationships.
- All original public assets, site.config.mjs, vercel.json and main.js are unchanged.
- FAQ content, categories and all 46 answers are unchanged.
- Local HTTP route/status/PDF MIME checks pass, including the custom 404.
- Every article is reachable through ordinary Insights links without JavaScript and appears in sitemap.xml and llms.txt.
- Representative Article and Breadcrumb data pass Google Rich Results CODE validation with no critical errors. Existing Organization noncritical issues remain.
- The local preview was inaccessible to the cloud browser. No interactive desktop/mobile browser pass, carousel click/swipe pass, or Lighthouse score is claimed.
- Production deployment and live validation remain to be completed after upload.

See INSIGHTS-UPDATE.md for architecture, maintenance, event tracking, exact verification and review limits.
