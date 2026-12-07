# components
Style shared primitives with semantic classes and ordinary CSS, independent of a utility build.

`components.css` imports the semantic tokens and supplies all styles required by the React primitives. Consumers load it once; no Tailwind scan, preset or generated utility sheet is needed. Load ordinary application CSS after the component sheet for same-specificity overrides. Radix state and orientation attributes drive select, switch, slider and table states. Keep focus, disabled controls and portaled content usable in both themes.

The requested boundary is independence from Tailwind in the design system itself. Shipping precompiled utility CSS would remove the consumer build step but retain a Tailwind source dependency, so these styles use maintained semantic selectors instead. Component props and Radix behavior are preserved; the removed preset and utility-merging semantics are documented in the package migration guide.

Primitive font families are explicit, so component rendering remains consistent across consumer resets.
