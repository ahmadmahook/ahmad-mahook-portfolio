# Ahmad Mahook · Portfolio 1.3

## Sharing and Music

Install Chrome before building. share.mjs uses Playwright to render the existing identity, local fonts, CSS tokens, headline and portrait offline with motion disabled. The resulting 1200 × 630 JPEG has a content hash in its filename. Edit copy.shareDescription or profiles.music in content.mjs to update the homepage preview text or Spotify destination.

build.mjs includes Open Graph and Twitter metadata in the initial HTML. Each study uses its own title, description and canonical URL. Each public page uses its own hashed preview rendered by share.mjs. The build also publishes the same JPEG at share.jpg for older cached metadata. After deploying, check og:image in the live HTML. Submit the page URL to [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to request a refresh. Other platforms may keep cached cards, especially for existing posts.

Node 22 builds static pages for [GitHub Pages](https://ahmadmahook.github.io/ahmad-mahook-portfolio/). Run **npm ci** and **npm start**. Open http://127.0.0.1:4174/ or http://127.0.0.1:4174/components.html. The server serves dist. Run **npm run build** after source edits.

## Architecture and editing

- build.mjs owns the route table, metadata, share image, icons, sitemap and fonts. Keep public assets flat. dist is disposable. The short head script initializes the saved theme before paint. Browser behavior lives in public/app.js.
- See [DESIGN.md](DESIGN.md) and [MOTION.md](MOTION.md) for shared geometry, typography, colors, button states, shadows and animation.
- Edit content.mjs for shared copy, socials, projects, chair states, CV entries and topics. Content strings are trusted source code. Review markup and escape special characters before adding external data.
- Copy a project record. Give it a unique lowercase id, choose assembly or relooq for a placeholder visual, set selected and year, and add sections as objects with title and body. Existing routes default to the visual name. Empty sections show the development notice. Set cover to { src, width, height, logo } for a single asset in public. Set logo to true for a centered mark. Set nda to true only when requested. Supply equivalent descriptions in the study. Use extraSections keyed by page id for additional text sections.
- Topic records need a unique id, name, title and body. Separate paragraphs with a newline. Add the matching illustration in art.mjs and --paint in public/style.css. Use editorial.mjs for expanded compositions, components.mjs for shared profiles and public/about.js for transitions and chess. Update profiles for the link destination. Test about.html#music, Escape and browser Back.
- Build-time profile refresh uses REFRESH=1. activity.mjs reads public Chess.com stats with a timeout and a dated local fallback. Update snapshots from verified results. No visitor API requests or credentials are required.

## Verification and release

Stop the preview before testing. Set SITE_URL to http://127.0.0.1:4174, run **node scripts/check --local-only**, then **node test.mjs** with REVIEW=1 and Chrome installed. Review the ignored screenshots and lighthouse.json. Clear SITE_URL for production. The workflow on main checks the build, runs Chrome and Lighthouse, refreshes public data, then publishes dist using the Pages base URL. Confirm Actions and run **node scripts/check --live-only**. The daily schedule also refreshes data.

Version 1 replaces the prior UI at 9005063. The old history is preserved. Remaining editorial work includes finished project studies, screenshots, the final wordmark and confirmation of classical editions.

## Asset record

- Ahmad supplied the unchanged portrait and original PDF. Inter and IBM Plex Mono come from Fontsource. Tabler supplies outline icons. Build output includes their licenses.
- Original SVG chair, topic illustrations and project art are in art.mjs. The carpet detail and thumbnail use [The Seley Carpet, The Metropolitan Museum of Art](https://www.metmuseum.org/art/collection/search/452921), public-domain image DP216190.
- albums.json records Spotify track IDs, titles, artists and cover sources. Store each thumbnail as public/track-ID.webp. Film poster sources in display order are [8½](https://upload.wikimedia.org/wikipedia/en/4/46/8Mezzo.jpg), [Some Like It Hot](https://upload.wikimedia.org/wikipedia/commons/b/b8/Some_Like_It_Hot_%281959_poster%29.png), [The Godfather](https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg) and [Inglourious Basterds](https://upload.wikimedia.org/wikipedia/en/c/c3/Inglourious_Basterds_poster.jpg). These reduced images identify the works discussed. Rights remain with their respective owners.

## Version 1.1

The previous production build at 9005063 remained live because the first redesign had only been built locally. The existing .github/workflows/pages.yml publishes dist from main.

The Sports panel uses the [Chelsea crest](https://en.wikipedia.org/wiki/File:Chelsea_FC.svg) as a personal reference. The mark belongs to its owner. Nature uses a resized AVIF of [Taro leaf underside, backlit by sun](https://commons.wikimedia.org/wiki/File:Taro_leaf_underside,_backlit_by_sun.jpg) by Avenue, shared under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

public/iran.svg is a local regional map based on [Natural Earth 1:10m Admin 1](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_1_states_provinces.geojson). South Khorasan is highlighted. Project each longitude and latitude to x = 244 + 53 × (longitude − 59.375917), y = 158 + 63 × (33.178444 − latitude). The marker is at (244, 158). Neighboring polygons are clipped by the viewBox.

Photography credits and source licenses live in photography.json. The smaller AVIF images and the Drogba WebP are resized derivatives under the linked licenses. The public domain Seley Carpet images are Met accession 1978.550, DP216190 and DP216198.

The Mahook contour mask was traced from [Mapzen Terrarium tile 12/2723/1647](https://s3.amazonaws.com/elevation-tiles-prod/terrarium/12/2723/1647.png). Decode heights as 256R + G + B/256 − 32768 metres. Interpolate crossings at 20 m intervals and emphasize 100 m contours. Center the 204 × 119 pixel source window at 33.178444° N, 59.375917° E in Web Mercator. [Terrain attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) includes USGS SRTM and GMTED2010.
