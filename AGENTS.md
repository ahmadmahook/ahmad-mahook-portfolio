# Portfolio maintenance

Read DESIGN.md and MOTION.md before editing UI. Present Ahmad as a product designer in English. Use Node 22, semantic static HTML, CSS and deferred vanilla JS. Build dist from build.mjs. Never edit generated output.

Edit content.mjs for copy, contact details, projects, CV and topics. Use projects[].sections, visual and extraSections keyed by page id. Keep supplied portrait and PDF unchanged. Preserve existing Pages URLs and the GitHub Actions workflow. Keep content accessible without JS. Respect reduced motion. Reserve media dimensions, defer secondary artwork and keep initial first-party resources under 350 KiB per page and browser JS below 10 KiB.

Run npm ci, node scripts/check --local-only and node test.mjs with REVIEW=1. Inspect both themes on phone, tablet and desktop. Review git diff. Report Lighthouse, weight, JS size, shifts and frame gaps. After authorized deployment check the Actions run and run node scripts/check --live-only.
