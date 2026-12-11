> Historical notes from pre-restructure versions. Paths and design descriptions below may refer to older versions. See the root README for current paths and behaviour.

# Bin Kaiff Portfolio — Obsidian / Champagne upgrade

Open `index.html` after extracting the ZIP. No dependency installation or framework build is required. For a normal deployed experience, serve the folder using a static host (e.g. Vercel; root directory is this folder). For local HTTP use `python -m http.server 8000` in the extracted folder. Existing Formspree configuration and external links are unchanged.

## Implemented features
1. Obsidian Black / Champagne Gold shared colour tokens.
2. Responsive typography and accessibility improvements; existing Inter / Georgia font stack retained.
3. Top navigation transitions to compact floating pill; responsive menu and active sections.
4. Reading progress at top plus scroll-triggered bottom share dock, LinkedIn, X, Facebook, copy link.
5. Circular navigation loading overlay with explicitly estimated percentage, document page-loading progress, streamed download progress where supported, existing contact form button loading. Fast native navigation is not artificially delayed.
6. Two-direction technology marquee with pause and dedicated skills page. Local SVG marks are bundled; some are simplified brand-style marks or labelled tiles, not verified official artwork.
7. Outlined gold View full résumé button with document icon and original viewer link.
8. Unified UI/UX refinement.
9. Responsive layouts, reduced motion, optimized WebP preview variants, original artwork retained, no new external JS runtime dependencies.
10. Availability indicator, editable in index.html.
11. Animated verified portfolio counts: 7 technical projects, 4 UI/UX projects, 3 research documents; no invented performance metrics.
12. Compact experience thumbnails and gallery with keyboard, thumbnail navigation and mobile swipe. Existing supplied UTA logo and project screenshots used. Other companies have initials until authentic logos/photos are supplied. No stock workplace photographs added. Experience dates updated to Jun 2024–Nov 2026 (UTA) and Apr 2023–Apr 2024 (NK Motors) per earlier user-specified dates; verify against CV before deployment.
13. Universal document viewer: dark theme, zoom percentage, fit modes, page navigation, expanded view, pinch-to-zoom, downloads; original files and pre-rendered document images preserved.
14. Homepage featured project carousel and three category carousels, curved image cutout cards, dedicated project/research pages (14 total), case study content and source links preserved, prev/next navigation, gallery and TOC.

## Testing and limitations
- All 19 HTML pages and local file links checked; JavaScript syntax checked.
- In-memory Chromium checks at 1440px and 390px: mobile navigation, scroll dock, document viewer, zoom, image viewer, carousel listing, and project page gallery. No JS runtime errors in the tested views. Native local URL navigation was blocked by the test environment's administrator policy; actual hosted navigation, network progress, downloads and contact submission were not end-to-end tested. No live deployment performed.
- Missing authentic company logos and workplace photos must be provided by the owner. Add image buttons with the `photo-trigger` / `data-gallery` / `data-photo` / `data-caption` attributes to extend a gallery.
- IMPORTANT: Existing offer/experience letters and PDFs were preserved, including potentially private address, salary, identification, and signatures. Review and redact private details in both PDFs and preview images before public deployment. Do not publish confidential documents as-is. Confirm title/date consistency with actual supporting letters.
- Original `.git` history and macOS metadata were excluded from the delivery ZIP. Existing source documents, original artwork and project pages were retained or converted to their dedicated detail pages.

## V2 mobile and loading refinements
- Resume CTA retains document viewer and uses 18px mobile heading gap and 46px minimum touch height.
- Navigation begins immediately; full-screen estimated loader appears only if navigation remains pending for 3 seconds. No arrival flash. Document progress, download progress and contact button loading also use the three-second threshold.

## V3 requested refinements
- Hero third statistic now reads 2+ Years of experience.
- Removed the top horizontal reading progress line; retained the bottom sharing and progress dock. Navbar has 14px desktop and 12px mobile top offset.
- Internal page navigation deliberately shows a three-second 0–100% transition before navigation. This is animation progress, not actual network download progress. Same-page anchors, downloads, external links and document previews keep their native behavior.
- Removed the homepage Things I've built showcase only. Category pages and case studies remain available.
- Removed Codveda project photo thumbnails; its internship letter remains. UTA existing project images remain. No NK Motors photos were supplied, so none were invented. To add real NK Motors photos, copy them to images/ and add an experience-photos block with data-gallery="NK" using the existing UTA markup as a template.

## V4
- Internal page transition: 2500 ms, simulated progress 0–100%, not network transfer measurement.
- Homepage category cards: original KyndKart, Mentora AI and UTA recruitment website cover images; image-to-surface gradient.
- NK Motors gallery: two images derived from supplied offer/experience letter headers, explicitly labeled document previews with personal details omitted. No verified workplace photos were available.
- Homepage selected-work marquee remains removed; all category/detail pages retained.

## V5
- Homepage category cards use three owner-supplied images in order: UI/UX Design (design monitors), Technical Projects (code), Work Migration Marketing (SLBFE news graphic). The complete card is a single accessible link with integrated full-bleed imagery, dark gradient, and moving circular CTA arrow. All previous text and tags retained.
- Internal page transition duration: 1800 ms, simulated animation progress, not actual network transfer. Other document and form loading thresholds remain unchanged.
- Verify permission for public reuse of supplied third-party imagery, particularly the news graphic.

## V6
- Internal forward page transitions: 1500 ms timed animation.
- Back links bypass transition; native browser Back stays unchanged.
- Homepage counters animate from 1 to 7, 4 and 3 on initial page arrival, respecting reduced motion.
- Research documents statistic restored at user request.

## V7
- Supplied BK logo in navigation, footer and favicon across all pages.
- 2+ Years of experience with count-up animation.
- Pointer-safe Back navigation; keyboard focus retained. Forward transition stays 1.5 seconds.

## V8
- Forward page navigation uses a three-dot Champagne Gold pulsing loader, replacing the circular percentage display. The intentional transition lasts 1200 ms before navigation starts; actual network time may vary.
- Back links, reading progress dock, statistics and document/form loading indicators unchanged. Reduced-motion preference disables dot animation.
