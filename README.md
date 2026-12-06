# Product Design System
Shared shadcn/ui components and CSS foundations for AIC, MDK and Product Assistant.

Install `@tobiasoberpaul/design-system` as a pinned npm dependency. React consumers import primitives from `@tobiasoberpaul/design-system/ui/button` (and equivalent subpaths), shared headers from `/product-header`, and the MDK-powered reader navigation from `/documentation-toc`. Only the latter needs the optional MDK peer. Import `/styles/tokens.css` and `/styles/page-spacing.css`; the framework-neutral `/styles/website.css` supplies typography, header navigation and buttons for static sites. Explicit `.light`/`.dark` classes or `data-theme` win over the system preference.

Tailwind 3 consumers extend `/tailwind-preset` and scan this package’s `src/**/*.{jsx,tsx}` for primitive classes. Resolve the package directory through its exported `package.json`; never hard-code a sibling checkout. Static HTML sites run `product-design-assets <output-directory>` during their build and load the resulting `website.css`. This is a generated deployment asset, not a separately edited source.

## Ownership

This package owns semantic palettes, responsive spacing, shared primitives, product header markup and reader navigation. AIC keeps its device preview, MDK keeps its motion engine and provider demonstrations, and Product Assistant keeps documentation and performance behavior. Motion adapters around shadcn dialogs remain in MDK examples.

## Development and releases

Run `npm ci`, `npm test`, `npm run build` and `npm run --silent docs:finish`. Publish with `npm publish --access public` after validation. Consumers update their pinned dependency and lockfile, then rebuild and check their surfaces. No runtime CDN or implicit latest version changes a deployed site. The initial implementation extracts existing AIP primitives and AIC/MDK foundations; see SHADCN-LICENSE for attribution.
