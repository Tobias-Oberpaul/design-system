# Product Design System
Shared CSS foundations and accessible React primitives, adapted from shadcn/ui without Tailwind.

Install `@tobiasoberpaul/design-system` as a pinned npm dependency. React consumers import primitives from `@tobiasoberpaul/design-system/ui/button` (and equivalent subpaths), shared headers from `/product-header`, and the MDK-powered reader navigation from `/documentation-toc`. Only the latter needs the optional MDK peer. Load `/styles/components.css` once for primitive styles and tokens. Add `/styles/page-spacing.css` for shared layouts. Explicit `.light`/`.dark` classes or `data-theme` win over the system preference.

No Tailwind installation, utility scanner, preset or CSS generation is required. The package uses semantic `ds-*` component classes and ordinary CSS. Applications may use any styling approach for their own content. Load application overrides after the shared stylesheet; `className` accepts ordinary classes and no longer merges conflicting utility names. Override semantic tokens or write scoped application selectors rather than relying on class-string order.

```jsx
import '@tobiasoberpaul/design-system/styles/components.css';
import {Button} from '@tobiasoberpaul/design-system/ui/button';

export function SaveButton() {
  return <Button variant="outline">Save</Button>;
}
```

Static HTML sites run `product-design-assets <output-directory>` during their build and load the resulting `website.css`. It imports tokens and component CSS using relative paths, without React or a bundler. This is a generated deployment asset, not a separately edited source. The registry release is still pending; existing consumers pin a private Git revision until distribution access is resolved.

## Migration from the initial extraction

Version 0.2 removes the `/tailwind-preset` export and the `tailwind-merge` helper dependency. Stop scanning the package's source for classes and load `/styles/components.css` instead. Component props and Radix behavior remain available. Existing applications may retain Tailwind for their own content; that is not a dependency of this design system.

## Ownership

This package owns semantic palettes, responsive spacing, shared primitives, product header markup and reader navigation. AIC keeps its device preview, MDK keeps its motion engine and provider demonstrations, and Product Assistant keeps documentation and performance behavior. Motion adapters around shadcn dialogs remain in MDK examples.

## Development and releases

Run `npm ci`, `npm test`, `npm run build` and `npm run --silent docs:finish`. Publish with `npm publish --access public` after validation. Consumers update their pinned dependency and lockfile, then rebuild and check their surfaces. No runtime CDN or implicit latest version changes a deployed site. The initial implementation extracts existing AIP primitives and AIC/MDK foundations; see SHADCN-LICENSE for attribution.
