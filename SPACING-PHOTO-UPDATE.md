# Section spacing and Nicole portrait framing: version 1.15.0

## Approved scope

Complete replacement build based on approved version 1.14.0, CapitalGenerations-Full-Website-Schema-and-Video-Cleanup.zip. The baseline archive checksum and every ZIP entry were verified before extraction. All existing source, assets, and generated deployment files remain included.

Only these requested presentation changes are introduced:

1. Tighter vertical spacing for regular sections throughout the site, with roughly a 25 to 30 percent reduction in the standard padding values.
2. Minimal FAQ reminder strips, with exactly 12px top and bottom padding on desktop and mobile. Their stacked mobile text/link gap is reduced from 16px to 6px.
3. Nicole Ortega's portrait is framed higher inside its existing card, removing excess headroom in the displayed crop.

The dedicated FAQ page retains its exact HTML, 46 questions, answers, six categories, accordion controls, category links, and existing layout. The proposed FAQ content expansion was declined and is not included.

## Spacing implementation

New overrides at the end of src/styles.css apply the compact rhythm to pages other than /faq. The existing stylesheet remains intact before this block so the dedicated FAQ layout is preserved.

| Element | Previous vertical spacing | New vertical spacing |
| --- | --- | --- |
| Standard desktop sections | clamp(76px, 9vw, 132px) | clamp(56px, 6.6vw, 96px) |
| Tight desktop sections, including CTA bands | clamp(48px, 6vw, 80px) | clamp(36px, 4.4vw, 60px) |
| Standard sections at widths up to 760px | 72px | 52px |
| Tight sections at widths up to 760px | 72px from the mobile generic section override | 36px |
| FAQ reminder strips on all supported widths | Generic tight/section padding | 12px |
| Homepage hero top | clamp(74px, 8vw, 110px) | clamp(54px, 6vw, 80px) |
| Homepage hero bottom | clamp(82px, 9vw, 130px) | clamp(60px, 6.6vw, 96px) |
| Inner page hero top | clamp(65px, 7vw, 100px) | clamp(48px, 5.2vw, 74px) |
| Inner page hero bottom | clamp(80px, 8vw, 116px) | clamp(58px, 6vw, 84px) |
| Privacy hero top/bottom on desktop | 100px / 90px | 72px / 66px |

Hero minimum heights are reduced alongside padding to prevent their previous minimum heights from recreating excess blank space: the desktop homepage cap changes from 860px to 640px, and inner page heroes from 650px to 480px. These remain minimum heights rather than fixed heights, so content can grow naturally. Mobile hero minimum heights remain auto, with 52px vertical padding.

The homepage video's existing compact bottom spacing, clamp(24px, 3vw, 40px), is retained. The dedicated watch page keeps its 32px top padding and 22px top padding at widths up to 560px. Card interior padding, buttons, accordion hit areas, typography, colors, media aspect ratios, navigation, and footer styling are retained.

The dedicated FAQ page is excluded from the new general spacing rules. Its content sections and CTA keep the approved prior spacing. The small FAQ reminder strips on the other ten pages are separate from the dedicated page.

## Nicole's portrait

Nicole's source WebP images are already 640 x 800 and 320 x 400, the same 4:5 aspect ratio used by the other team portraits. The perceived vertical misalignment comes from extra wall above her head, not a different image size.

A modifier class is applied only to Nicole's card media. Its image is scaled to 1.2 with the transform origin at the bottom center, clipping the additional top and side space inside the existing overflow-hidden 4:5 frame. At the 640 x 800 source size, this corresponds to a displayed source window of about 533 x 667, starting about 133 source pixels below the original top. A head position around source y=200 moves to about y=80 in the original-size card coordinate system.

The source image is not generated, retouched, stretched, or replaced. Her facial features remain the original photograph. Both responsive source sizes get the same proportional framing. The hover scale changes to 1.222 so hovering preserves the corrected crop instead of snapping back to the old framing. The card dimensions, grid order, text, alt text, and lazy loading are unchanged.

## Verification

- npm ci --ignore-scripts completed with the existing lockfile dependencies.
- npm run validate passed: 14 pages plus a 404 page, 15 HTML files, and 62 generated files.
- JavaScript module syntax check passed for the changed content module.
- Compared every generated HTML page with the 1.14.0 ZIP. All retained HTML is unchanged apart from the single Nicole modifier class on About and regenerated inline Services CSS.
- The dedicated /faq HTML is byte identical to the previous release.
- Every JSON-LD block is byte identical to the previous release. Four Service entities, Organization, breadcrumbs, FAQ data, website data, and video data are preserved.
- All original public media files are byte identical. The six-person team order is unchanged, with Nicole, Aline, and Vitoria in the second desktop row.
- All ten FAQ reminder strips are present and receive the final 12px padding rule. The generated inline Services stylesheet retains that rule and the responsive compact section rules.
- site.config.mjs, vercel.json, src/main.js, src/faq.mjs, src/schema.mjs, src/template.mjs, src/video.mjs, components, build logic, CSS optimization logic, and the existing validation script are unchanged.
- Sitemap still contains 14 page URLs and one video record. Existing video fallback cleanup and /video footer discovery remain.
- Contact details, Google Analytics, Formspree, WhatsApp, LinkedIn, Microsoft Bookings URL, and iframe loading behavior are unchanged.
- No new dependencies, browser scripts, media files, analytics events, or external services were added.

An interactive browser was not available for this turn, so a fresh desktop/mobile screenshot or browser visual pass is not claimed. The checks above cover the generated markup, retained configuration, CSS output, media integrity, responsive rules, and build. No fresh PageSpeed score or external validator result is claimed. See SCHEMA-AND-VIDEO-UPDATE.md for the prior schema validation results and their factual limits.

## Upload and review

Use UPLOAD-TO-GITHUB.txt to copy the complete ZIP contents into the existing local repository, commit, and Push origin. Vercel uses the existing build command and dist output directory. No old repository files need to be deleted.

After Vercel is Ready, review Home, a service page, About, Book, Video, and FAQ on desktop and mobile. Check Nicole's framing at rest and on hover, the compact reminder strips, and the smaller section spacing. FAQ wording and dropdown controls should match the prior release. Request live review in this chat after deployment.

Preparing this archive does not deploy to GitHub or Vercel, submit URLs to Search Console, book appointments, or send form messages. Live validation is pending deployment.
