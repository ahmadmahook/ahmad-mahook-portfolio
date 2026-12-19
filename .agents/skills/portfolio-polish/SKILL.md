---
name: portfolio-polish
description: Use when asked to polish, improve, or audit this portfolio site.
---

Read AGENTS.md, DESIGN_1.md and MOTION.md. Use web-design-guidelines and its bundled rules to audit the affected templates, styles and interactions. Record file and line evidence. For audit-only requests report findings without editing or publishing.

For approved changes, fix shared causes while keeping content data-driven. Run node scripts/check and REVIEW=1 node test.mjs (PowerShell uses $env:REVIEW="1"). Inspect all six screenshots per page, keyboard focus, reduced motion, layout shifts and slow frames. Report Lighthouse scores and remaining gaps. Commit only intended files and push when authorized. Monitor the Pages workflow through the public check, then run node scripts/check --live-only without credentials and return the exact share URL.
