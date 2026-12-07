# motion-toggle
Provide one accessible, persistent motion preference control in every header.

`motion-toggle.jsx` renders the Reduced motion toggle with shared icon geometry, aria-pressed, a descriptive action title and system-enforced aria-disabled state. It persists user choices, follows storage and OS changes, and optionally reports effective state to application previews through reducedMotion/onReducedMotionChange. Storage failures do not break local interaction.
