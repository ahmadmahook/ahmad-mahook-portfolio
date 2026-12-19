# Motion

Adjust the root tokens in public/style.css. Use --ease-out to settle movement. --hover-time controls 480ms button feedback and --contract sets the 750ms floating header transition. Press feedback starts immediately and lasts 100ms. --change controls 720ms chair and topic entrances. --reveal and --step set the 1200ms artwork reveal and 150ms stagger.

public/app.js uses IntersectionObserver once per artwork. The primary layer stays visible. Supporting layers move out from the center. Keep transforms small and deterministic. The header keeps its flow height and uses a backdrop filter with a solid fallback. Topic navigation updates the fragment and restores focus and position on minimize. Preserve the reduced-motion rule and avoid blocking input during transitions.

## Version 1.1

The portrait, introduction, role, headline, description and actions enter once per document with CSS keyframes. Use --change for duration and 120ms between groups. Other page headings enter without delay. Reduced motion skips the sequence.

The original supporting frames stayed spread after the first intersection. This could resemble a hover that never reset. The wait state now applies without a reverse transition at initialization. Only the children own the scroll reveal transforms. Fine-pointer hover translates the parent artwork by 3px and returns it on exit. Test rapid crossings after the reveal settles.
