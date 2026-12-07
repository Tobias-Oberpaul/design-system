# Product Design System
Shared CSS foundations and accessible React primitives, adapted from shadcn/ui without Tailwind.

Install `@tobiasoberpaul/design-system` as a pinned npm dependency. React consumers import primitives from `@tobiasoberpaul/design-system/ui/button` (and equivalent subpaths), shared headers from `/product-header`, and the MDK-powered reader navigation from `/documentation-toc`. The TOC and shared content transitions need the optional MDK peer. Load `/styles/components.css` once for primitive styles and tokens. Add `/styles/page-spacing.css` for shared layouts. Explicit `.light`/`.dark` classes or `data-theme` win over the system preference.

No Tailwind installation, utility scanner, preset or CSS generation is required. The package uses semantic `ds-*` component classes and ordinary CSS. Applications may use any styling approach for their own content. Load application overrides after the shared stylesheet; `className` accepts ordinary classes and no longer merges conflicting utility names. Override semantic tokens or write scoped application selectors rather than relying on class-string order.

```jsx
import '@tobiasoberpaul/design-system/styles/components.css';
import {Button} from '@tobiasoberpaul/design-system/ui/button';

export function SaveButton() {
  return <Button variant="outline">Save</Button>;
}
```

Websites built with this design system use React. They may prerender React components to HTML and hydrate them in the browser. Shared styles remain ordinary CSS. Website builds can run `product-design-assets <output-directory>` to copy styles into their deployment and load `website.css`; its relative imports require no utility generation. These files are generated deployment assets, not separately edited sources. The registry release is still pending; consumers currently pin a revision of the public Git repository until the first registry release is available.

## Migration from the initial extraction

Version 0.2 removes the `/tailwind-preset` export and the `tailwind-merge` helper dependency. Stop scanning the package's source for classes and load `/styles/components.css` instead. Component props and Radix behavior remain available. Existing applications may retain Tailwind for their own content; that is not a dependency of this design system.

## Ownership

Documentation navigation uses `DocumentationToc` from `/documentation-toc`. Load `/styles/documentation-toc.css` (included by `/styles/website.css`), provide an element with `data-ds-reader`, and pass stable `root`, `article` and `header` refs plus `sections: [{id, title}]`. Each ID belongs to a content section. The component owns active markers, tooltips, scroll tracking and responsive rail behavior. Use `backLink` for a real navigation link or `onBack` for an application-owned stack. The TOC requires the optional MDK peer; it must not be copied into a consumer-specific implementation.

Run `npm run test:toc -- <documentation-url> <documentation-url>` after shared TOC changes to compare actual consumer rendering, section tracking, deep links and compact-rail behavior. This is an explicit UI check, not an additional per-task documentation process.

Shared website headers use `ProductHeader` and its shipped stylesheet. Header height, typography, navigation geometry and line colors are one contract across consumers. Applications supply branding, labels and actions; they do not restyle those shared measurements. The optional `overlay` prop reserves the same geometry for a header above an application-owned scroller.

Compare running websites after header changes with `npm run test:header -- <url> <url>`. The explicit browser check covers light/dark themes, responsive widths and actual border pixels. It is separate from the lightweight documentation finish command.

This package owns semantic palettes, responsive spacing, shared primitives, product header markup and reader navigation. Product-specific content, previews, data access, business logic and specialized motion adapters belong in the consuming application.

## Development and releases

Run `npm ci`, `npm test`, `npm run build` and `npm run --silent docs:finish`. Publish with `npm publish --access public` after validation. Consumers update their pinned dependency and lockfile, then rebuild and check their surfaces. No runtime CDN or implicit latest version changes a deployed site. See SHADCN-LICENSE for attribution of the adapted primitives.

Website content uses `styles/website-content.css`: apply `ds-prose` to articles and `ds-hero-copy` to hero copy. Use `CodeBlock` or `useCodeBlocks` from `/code-block` for shared code panels and copying. Load the content stylesheet after application layout rules. Compare all consumer routes with `npm run test:website -- <url> ...`, in addition to the focused header and TOC checks.

The TOC requires the installed MDK `motion.css` stylesheet in addition to its own appearance rules. Import `@tobiasoberpaul/mdk/motion.css` before mounting transitions; asset-copy builds must resolve and copy that stylesheet from the installed peer and link it on every TOC page. Do not copy individual token values.

Every ProductHeader includes a persistent color-theme toggle. Import themeInitializationScript from `@tobiasoberpaul/design-system/theme` and emit it in the document head before styles and hydration. A saved light/dark choice wins over the system preference; otherwise changes to that preference are followed. Use the header’s optional theme/onThemeChange props to synchronize application-owned previews.

Every header also includes a persistent reduced-motion control. The system preference cannot be overridden with full motion. `useMdkReveal` from `/site-motion` provides MDK page-entry and content-change transitions; load the installed peer’s `motion.css`. MDK 0.6 or newer is required for these transitions. No independent CSS animation recipe is introduced.
