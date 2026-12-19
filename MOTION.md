# Motion

Adjust the root tokens in public/style.css. Use --ease-out to settle movement. --hover-time controls 480ms button feedback and --contract sets the 750ms floating header transition. Press feedback starts immediately and lasts 100ms. --change controls 720ms chair and topic entrances. --reveal sets the 1200ms topic animation duration.

The header keeps its flow height and uses a backdrop filter with a solid fallback. Topic navigation updates the fragment and restores focus and position on minimize. Preserve the reduced-motion rule and avoid blocking input during transitions.

## Version 1.2

The portrait, introduction, role, headline, description and actions enter once per document with CSS keyframes. Set --intro-offset (-14px), --intro-time (850ms) and --intro-step (110ms) in public/style.css. Other page headings enter without delay. Reduced motion skips the sequence.

## Version 1.4

Project cards use one static visual. Keep hover feedback instantaneous and preserve keyboard focus outlines. Test both listings and related links with touch and pointer input.
