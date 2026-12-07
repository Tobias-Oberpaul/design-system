# product-header
Renders product-supplied branding, navigation and actions with a configurable accessible navigation label.

- `product-header.jsx` — Renders product-supplied branding, navigation and actions with a configurable accessible navigation label, stable styling slots and optional overlay positioning. Geometry lives exclusively in the shared header stylesheet.

Every ProductHeader includes ThemeToggle before consumer actions. Consumers must not add another theme button. Supply theme/onThemeChange only when application state must drive dependent previews; otherwise the control manages its own state.

Every header also includes MotionToggle beside ThemeToggle. Optional reducedMotion/onReducedMotionChange props report the effective preference to specialized previews. Promotional repository links do not belong in the shared shell.
