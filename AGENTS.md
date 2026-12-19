# Portfolio maintenance

Read DESIGN.md and MOTION.md before changing UI. They replace DESIGN_1.md. Follow the shared tokens in public/style.css. Present Ahmad as a product designer. Keep the site in English.

Use Node 22, semantic static HTML, CSS and deferred vanilla JS. Generate dist from build.mjs and content.mjs. Never edit generated files. Keep copy, links and projects in content.mjs. Use projects[].sections for case studies and extraSections keyed by page id. Reuse assembly, clarix or relooq artwork via visual. Derive lists from data.

Keep initial first-party resources within 350 KiB uncompressed per page including fonts and browser JS under 10 KiB. Exclude optional third parties and downloads. Reserve media dimensions and defer below-fold assets. Preserve content without JS and respect reduced motion.

## Verification

- Run npm ci and node scripts/check. Review git diff for unrelated edits.
- Run node test.mjs with REVIEW=1. Inspect phone, tablet and desktop in both themes. Verify keyboard navigation, theme persistence, reduced motion, CV and any existing form states.
- Report Lighthouse scores, weight, JS size, layout shifts and frame gaps.
- GitHub Actions publishes dist to Pages. For authorized deployments verify the run and HTTP 200 for HTML, CSS, JS and fonts with node scripts/check --live-only.
