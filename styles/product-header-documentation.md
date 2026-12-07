# product-header
Own exact shared header geometry, navigation typography and border rendering.

- `product-header.css` — Defines the single header height, responsive layout, slot geometry, font metrics and border colors used by every consumer. Content slots may differ; consumer styles must not replace these measurements.

The data-ds-header selector identifies the React component. Brand, navigation and action data attributes isolate its styling from application utility classes. Navigation separators are positioned lines rather than extra item borders, so item geometry does not change with position. Overlay mode preserves the same geometry while allowing an application-owned full-height scroller.

The shared 36px theme icon button uses the same dimensions, stroke width, focus and hover behavior in every header. Its visible Sun/Moon glyph follows data-theme, including before hydration.

The motion icon uses the same 36px geometry as the theme control. data-reduced-motion applies zero MDK duration tokens with precedence over application timing controls. Readers disable smooth scrolling and enter without translation to preserve anchor placement.
