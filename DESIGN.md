# Design system

Open /components.html on the local server for the component review. Use the header to inspect both modes. Tab through buttons, then compare pressed, hover, loading and disabled treatments. The page stays outside navigation and the sitemap.

## Foundations

public/style.css starts with the neutral and blue palettes, local fonts and semantic roles. Use --paper for the canvas, --surface and --raised for panels, --ink for foreground and --text for supporting copy. Update dark values in both the manual selector and the system preference block. Change fonts in the build asset map and @font-face together. Inter carries reading and display type. IBM Plex Mono carries controls and metadata.

Keep spacing in multiples of four. The main rail is 88% wide up to 1184px. Layouts change at 1000, 820 and 700px, with smaller corrections at 380 and 350px. The header occupies 56px in every state.

## Components

components.mjs exports HTML renderers. button takes a label, destination, class list, Tabler outline name and optional attributes. An empty destination creates a button. Set --height, --pad and --icon in .btn, .small and .large. The heights are 40, 32 and 44px respectively. The 1.5px secondary stroke is an inset shadow on the pseudo-element so it preserves outer dimensions. --shadow controls button elevation and --tile controls About cards. Edit --edge separately for contrast.

Use class selectors scoped under .study and the project id for individual case studies. Illustration coordinates and project layers live in art.mjs. Keep real screenshots separate from the abstract illustrations. See README.md for content and publishing.

## Version 1.1

The full-width header rail has 10px insets and equal outside grid columns. The 36px contact pill sits 10px from three edges. Its 28px circle surrounds a 20px arrow. The 44px theme control contains a single visible 24px icon. The floating header keeps its 56px height at 92% desktop width, with smaller margins below 1000px.

The three illustrations share the same chair geometry in art.mjs. The short leg, cushion and open book move attention from the problem to the activity. Courier New provides a closer fallback for Plex while fonts load.

## Version 1.3

The shared project cards inherit --ink, --text and --edge. Set --project-frame, --project-surface and --project-pattern in the theme blocks. Light uses #F5F5F5 over white with black stripes at 3.5% opacity. Dark uses #262626 over #1D1D1D with white stripes at 3.5%. The standalone case-study art keeps its original charcoal frame.

The chair picker uses three equal 72 × 36 px text buttons in a 4px padded track. Edit --segment-width and --segment-height locally and the --segment-* color tokens in each theme. The button group exposes aria-pressed immediately. Its single selected surface moves to the zero-based --choice index over --hover-time with --ease-out. Reduced motion makes the change instant. Global badges and tags are independent.
