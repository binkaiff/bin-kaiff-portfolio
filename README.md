# Bin Kaiff Portfolio — Final (V8, reorganized)

Static HTML, CSS and JavaScript. No framework, dependency installation or build step required.

## Open locally
Extract the ZIP, open `index.html`, or run `python3 -m http.server 8000` from this folder and visit http://localhost:8000. VS Code Live Server also works. Relative links support direct file opening, including nested pages.

## Structure
- `index.html`: homepage.
- `pages/skills.html`: technologies.
- `pages/projects/{ui-ux,technical,work-migration}/`: category index pages and individual case studies.
- `assets/css/`: existing styles; `assets/js/`: existing behaviour, including 1.2-second pulsing forward loader in `upgrade.js` and no loader on Back links.
- `assets/images/`: branding, profile, category covers, original project artwork, experience assets, technologies, document previews and optimized images.
- `assets/documents/`: résumé, letters, certificates and research PDFs.
- `docs/`: historical update notes and exact file migration map.

Document previews resolve from the script URL, not the current page. Original media is retained; some project images are also reused in experience galleries rather than duplicated. The previous transition script remains archived in `assets/js/` but is not loaded by V8 pages.

## Deploy on Vercel
Select this folder as project root; use the Other/static preset, no build command, and serve the root (not `pages/` or `assets/`). `vercel.json` includes permanent redirects for previous page URLs, the résumé and commonly shared branding URLs. Sitemap and canonical/OG paths retain the existing production domain. Update them if the domain changes.

External links and contact endpoint are unchanged. Review the original documents for personal details before publishing. No document has been redacted or modified by this restructuring.
