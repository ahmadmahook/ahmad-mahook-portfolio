# Motion

Adjust the root tokens in public/style.css. Use --ease-out to settle movement. --hover-time controls 480ms button feedback and --contract sets the 750ms floating header transition. Press feedback starts immediately and lasts 100ms. --change controls 720ms chair and topic entrances. --reveal and --step set the 1200ms artwork reveal and 150ms stagger.

public/app.js uses IntersectionObserver once per artwork. The primary layer stays visible. Supporting layers move out from the center. Keep transforms small and deterministic. The header keeps its flow height and uses a backdrop filter with a solid fallback. Topic navigation updates the fragment and restores focus and position on minimize. Preserve the reduced-motion rule and avoid blocking input during transitions.

## Version 1.2

The portrait, introduction, role, headline, description and actions enter once per document with CSS keyframes. Set --intro-offset (-14px), --intro-time (850ms) and --intro-step (110ms) in public/style.css. Other page headings enter without delay. Reduced motion skips the sequence.

The one-time reveal used to leave the supporting layers fully spread. Project cards now reveal to a compact 3% offset and 1° rotation using transform. Fine-pointer hover uses separate translate and rotate properties for the additional spread and lifts the artwork by 3px. Only the reveal has a stagger. The card defines the hover boundary, and decorative layers ignore pointer events. Test interrupted transitions and scroll exits on both listings.
