# ClariX case study

The ClariX record in ../content.mjs selects this project's stylesheet and renderer. Update the copy and research in content.mjs here. The storyboard caption arrays alternate plain and emphasized runs. The Impact × Effort list transcribes the original matrix and preserves its stars. The UI section renders the seven flows in flows.mjs. Each frame has a full-size lossless WebP and a caption. Multi-frame flows also have 200px thumbnails named with a -thumb suffix. The source PNGs were 2560 by 1664.

For other projects enable galleries in the project record and pass the shared tool renderer from the section callback to galleries(flows, tool) in ../gallery.mjs. Set width and height per flow and use thumb to override the thumbnail URL. Keep the gallery script before app.js so the tooltip handlers attach to the controls.

components.mjs produces static HTML. style.css is scoped to the study article so navigation and related projects keep the portfolio styles. The build copies assets to flat, prefixed URLs and loads the stylesheet on clarix.html only.

## Assets

The graphics come from the supplied ClariX Case.pdf. The logo uses public/clarix.svg. The journey expressions and survey charts use the supplied SVGs. The eight source icons use lossless WebP. The three supplied group illustrations combine their transparent SVG containers and colored highlights in high-resolution WebP. The illustrated scenes, mixed-media diagrams, avatars, source marks and app icons are individual WebP exports. media.json records each image's format and intrinsic pixel or viewBox dimensions.

Fraunces comes from [Google Fonts](https://github.com/google/fonts/tree/main/ofl/fraunces) under the included SIL Open Font License. The local Latin WOFF2 keeps the 400–650 weight range with display optical sizing. Satoshi Regular and Bold are the original [Fontshare](https://www.fontshare.com/fonts/satoshi) WOFF2 files. Satoshi trademarks and copyrights belong to Indian Type Foundry. See the [Fontshare terms](https://www.fontshare.com/terms).

Run the portfolio checks from the repository root. Inspect the two themes, native concept disclosure and full-size matrix link when updating the study.
