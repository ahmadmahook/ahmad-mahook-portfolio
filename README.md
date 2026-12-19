# Ahmad Mahook portfolio

Run npm ci with Node 22, then node build.mjs. Serve dist with VS Code Live Server. Run node test.mjs with Chrome installed for layout, theme, PDF, scroll interaction and Lighthouse checks.

Edit content.mjs to change copy, profiles and projects. A project's unique lowercase id becomes its HTML filename. Each entry in sections accepts title, text and optional image with src, width, height and alt. Put files in public. Artwork in build.mjs uses the project id and defaults to a grid icon.

Contact links open the visitor's email application.

Pages publishes on pushes to main, manual runs and a daily refresh of Letterboxd at 05:27 UTC. SITE_URL controls the canonical base for social previews and the custom 404 page. Chess.com ratings load in the browser and are cached for an hour.

Fonts are self-hosted Latin subsets of variable Inter Tight, plus JetBrains Mono. UI glyphs come from Phosphor Light and brand marks from Simple Icons.