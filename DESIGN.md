# Design system

Open /components.html on the local server for the component review. Use the header to inspect both modes. Tab through buttons, then compare pressed, hover, loading and disabled treatments. The page stays outside navigation and the sitemap.

## Foundations

public/style.css starts with the neutral and blue palettes, local fonts and semantic roles. Use --paper for the canvas, --surface and --raised for panels, --ink for foreground and --text for supporting copy. Update dark values in both the manual selector and the system preference block. Change fonts in the build asset map and @font-face together. Inter carries reading and display type. IBM Plex Mono carries controls and metadata.

Keep spacing in multiples of four. The main rail is 88% wide up to 1184px. Layouts change at 1000, 820 and 700px, with smaller corrections at 380 and 350px. The header occupies 56px in every state.

## Components

components.mjs exports HTML renderers. button takes a label, destination, class list, Tabler outline name and optional attributes. An empty destination creates a button. Set --height, --pad and --icon in .btn, .small and .large. The heights are 40, 32 and 44px respectively. The 1.5px secondary stroke is an inset shadow on the pseudo-element so it preserves outer dimensions. --shadow controls button elevation and --tile controls About cards. Edit --edge separately for contrast.

Use class selectors scoped under .study and the project id for individual case studies. Illustration coordinates and project placeholders live in art.mjs. Keep real screenshots separate from the abstract illustrations. See README.md for content and publishing.

## Version 1.1

The full-width header rail has 10px insets and equal outside grid columns. The 36px contact pill sits 10px from three edges. Its 28px circle surrounds a 20px arrow. The 44px theme control contains a single visible 24px icon. The floating header keeps its 56px height at 92% desktop width, with smaller margins below 1000px.

The three illustrations share the same chair geometry in art.mjs. The short leg, cushion and open book move attention from the problem to the activity. Courier New provides a closer fallback for Plex while fonts load.

## Version 1.3

The shared project cards inherit --ink, --text and --edge. Set --project-frame, --project-surface and --project-pattern in the theme blocks. Light uses #F5F5F5 over white with black stripes at 3.5% opacity. Dark uses #262626 over #1D1D1D with white stripes at 3.5%.

The chair picker uses three equal 72 × 36 px text buttons in a 4px padded track. Edit --segment-width and --segment-height locally and the --segment-* color tokens in each theme. The button group exposes aria-pressed immediately. Its single selected surface moves to the zero-based --choice index over --hover-time with --ease-out. Reduced motion makes the change instant. Global badges and tags are independent.

## Version 1.4

Use the project grid for listings and related(current) for the final section before the footer. Cards have a 12px frame and an 8px inset with 4:3 artwork. Each column needs 286px plus a 20px gutter between columns. The rail fits three columns. Related work caps at two.

Scope custom layouts, diagrams and illustrations under .study.<id> in public/style.css. Override --study-accent (blue-500), --study-background (paper) and --study-surface (project-surface) there. Add a component function to a sections entry for custom static HTML. Keep the header and related cards outside that scope.

Use alert({ variant, title, description, action, dismiss }) in components.mjs. Information is the default. Supply an action with label and href. Set dismiss to true only for optional messages. Static notices use role="note". The NDA warning follows the metadata when a project sets nda to true. Review all four variants at /components.html.

Reserve these scales for state feedback. Information uses blue. The first component block is for light mode and the second applies to both dark selectors.

```css
  --error-25: #FFFBFA;
  --error-50: #FEF3F2;
  --error-100: #FEE4E2;
  --error-200: #FECDCA;
  --error-300: #FDA29B;
  --error-400: #F97066;
  --error-500: #F04438;
  --error-600: #D92D20;
  --error-700: #B42318;
  --error-800: #912018;
  --error-900: #7A271A;
  --warning-25: #FFFCF5;
  --warning-50: #FFFAEB;
  --warning-100: #FEF0C7;
  --warning-200: #FEDF89;
  --warning-300: #FEC84B;
  --warning-400: #FDB022;
  --warning-500: #F79009;
  --warning-600: #DC6803;
  --warning-700: #B54708;
  --warning-800: #93370D;
  --warning-900: #7A2E0E;
  --success-25: #F6FEF9;
  --success-50: #ECFDF3;
  --success-100: #D1FADF;
  --success-200: #A6F4C5;
  --success-300: #6CE9A6;
  --success-400: #32D583;
  --success-500: #12B76A;
  --success-600: #039855;
  --success-700: #027A48;
  --success-800: #05603A;
  --success-900: #054F31;
  --alert-information-bg: var(--blue-25);
  --alert-information-border: var(--blue-300);
  --alert-information-text: var(--blue-700);
  --alert-warning-bg: var(--warning-25);
  --alert-warning-border: var(--warning-300);
  --alert-warning-text: var(--warning-700);
  --alert-success-bg: var(--success-25);
  --alert-success-border: var(--success-300);
  --alert-success-text: var(--success-700);
  --alert-error-bg: var(--error-25);
  --alert-error-border: var(--error-300);
  --alert-error-text: var(--error-700);
/* Dark */
  --alert-information-bg: #111C33;
  --alert-information-border: var(--blue-900);
  --alert-information-text: var(--blue-200);
  --alert-warning-bg: #21190E;
  --alert-warning-border: var(--warning-800);
  --alert-warning-text: var(--warning-200);
  --alert-success-bg: #10251C;
  --alert-success-border: var(--success-800);
  --alert-success-text: var(--success-200);
  --alert-error-bg: #291513;
  --alert-error-border: var(--error-800);
  --alert-error-text: var(--error-200);
```
