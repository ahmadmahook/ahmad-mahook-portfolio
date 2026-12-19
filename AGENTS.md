# Portfolio maintenance

Node 22 builds static HTML in dist from build.mjs and content.mjs. Use semantic HTML, CSS and deferred vanilla JS. GitHub Actions publishes dist to Pages. Never edit generated files.

## Constraints

- Follow DESIGN_1.md before any skill. Use Open Runde, JetBrains Mono for metadata, sky and night palettes, one blue accent, minimal boundaries and accessible contrast. Preserve the brand colors.
- Follow MOTION.md. Use only transform and opacity. Keep all content available without motion or JS.
- Keep projects, copy and links in content.mjs. Use projects[].sections for case studies and extraSections keyed by page id for additional sections. Reuse artwork by setting visual to assembly, clarix or relooq. Never hardcode project lists in templates.
- Initial first-party resource budget per page is 350 KiB uncompressed including fonts, excluding optional third-party content and downloads. Browser JavaScript must stay under 10 KiB uncompressed. Reserve image dimensions and defer below-fold media.

## Definition of done

- [ ] npm ci and node scripts/check succeed. Review git diff for unrelated edits.
- [ ] Run node test.mjs with REVIEW=1 and inspect phone, tablet and desktop in both themes. Verify keyboard, reduced motion, CV and form states.
- [ ] Report Lighthouse scores, page weight, JS size, layout shifts and any frame gaps.
- [ ] For authorized deployments, verify GitHub Actions success and HTTP 200 for the public URL, CSS, JS and fonts with node scripts/check --live-only.
