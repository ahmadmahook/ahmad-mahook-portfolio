# Motion

Use movement to acknowledge input or explain a relationship. Leave reading surfaces still. No automatic section entrances, scroll locking, animation libraries or waiting for transitions before navigation.

Animate only transform and opacity. Use 150ms for feedback, 240ms for a control change and cubic-bezier(.22,1,.36,1) to settle. Move the shadow inside the moon, keeping the control fixed. Limit hover motion to fine pointers and use a 0.98 press for primary actions.

Use CSS scroll timelines for optional effects. Provide static defaults first. Keep content and navigation usable without scripts. Under reduced motion, skip transitions and animations and use instant scrolling. Load complex project motion only on its own page.

Review both themes on phone, tablet and desktop. Test keyboard focus, reduced motion, layout shifts and frame gaps above 25ms.
