# Ahmad Mahook portfolio

Use Node 22 and npm ci, then run node build.mjs. Open dist/index.html or serve dist with VS Code Live Server. Run node test.mjs with Chrome installed to check screen sizes, themes and Lighthouse.

Edit content.mjs to change projects. Each unique id becomes an HTML filename. Add image as a filename in public for the preview. Each entry in sections accepts title, text and optional image with src and alt. Add [quote, author] pairs to quotes to display testimonials.

Set repository Actions variables WEB3FORMS_KEY and CLARITY_ID to activate those services. Both identifiers are visible in the generated HTML. Leave them empty for email drafts and no analytics.

Pushes to main run tests and upload portfolio and lighthouse artifacts. When GitHub Pages is available, select GitHub Actions as the publishing source and run Portfolio manually or push again. SITE_URL controls the canonical base for social previews and the custom 404 page.
