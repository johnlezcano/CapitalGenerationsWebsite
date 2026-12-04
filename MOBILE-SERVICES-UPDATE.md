# Mobile Services performance update

This complete replacement package is based on the approved blue booking banner release.

## Scope
On the Services overview page (/services or /services/) at viewport widths up to 760px:
- Entrance fade/slide animations are skipped, with all content immediately visible.
- The sticky header uses a solid white background without background blur.
Desktop effects and effects on other pages remain unchanged. No content, images, video, booking behavior, forms, analytics, SEO, Vercel settings, or llms.txt were changed.

## Verification
- Production build and repository validator passed.
- JavaScript syntax passed.
- Browser checks at 320px and 390px confirmed no header blur, all reveal sections visible, and no horizontal overflow. The mobile menu opened and closed correctly at 390px.
- Desktop Services and mobile Contact retained their existing header blur and reveal behavior.
- Focused logic checks covered the 760px breakpoint, desktop Services, other pages, and reduced motion.
- All existing HTML pages and original media/assets were verified byte-for-byte unchanged from the prior complete package.
- No measured speed improvement is claimed. This removes the deliberate animation delay and reduces header rendering work on the targeted mobile page.

## Upload
Extract this ZIP and copy its contents into your existing Capital Generations repository, replacing matching files and preserving .git. Commit in GitHub Desktop, then Push origin. The existing Vercel project will build from that push.
