# Shared product design system
Keep all source, documentation and UI copy in English.

Read [local navigation](design-system-documentation.md) before changes. Shared tokens and shadcn/ui primitives belong here; product behavior, data access, content and specialized example adapters stay in consumers. Keep descriptions independent of named consuming websites. Keep CSS independent of framework-specific styling tools. Do not copy shared sources into consumers; build assets from the pinned package. Keep meaningful motion in MDK, which is an optional peer used by the documentation TOC and shared website content transitions.

Implement shared primitive styles in ordinary CSS with semantic `ds-*` classes. The package must not require Tailwind, a utility scanner or class-merging helpers. Keep Radix state, keyboard and focus behavior intact, and document stylesheet imports and CSS override order.

Websites built with this design system use React component trees. Prerendering is supported, with React hydration for interactive pages. Adding React as an unused dependency does not satisfy this contract. CSS remains ordinary CSS; React does not introduce a Tailwind requirement.

Shared header geometry, typography, border widths and colors belong exclusively to ProductHeader and product-header.css. Consumer-specific copies or overrides must not change these measurements. Keep brand, navigation and actions as content slots. Compare actual consumer rendering with test:header after shared-header changes rather than relying only on isolated component screenshots.

Documentation contents navigation uses DocumentationToc and its shared reader stylesheet. Consumers provide section IDs, titles, references and optional navigation callbacks; they must not implement a separate sidebar, marker animation, scroll tracker or mobile rail. Consult the relevant existing component before adding a new common UI implementation.

Maintain sibling group documentation and directory navigation using the Product Assistant convention. Run `npm run --silent docs:finish` after file changes, and build and test after changing the package. Check consumers affected by shared changes. Preserve shadcn/ui attribution.

Shared content typography, code panels, copy feedback, tables, hero copy, example chrome and grouped controls belong to website-content.css and the code-block component. Consumers may arrange content but must not fork these recipes. After integration changes, compare all affected routes and provider frames with test:website in both themes and viewport sizes, then exercise their interactive states.

Every website header includes the shared ThemeToggle. Keep its icon, accessible state, persistence and system-preference behavior in the design system. Emit themeInitializationScript in each document head before styles to prevent a wrong-theme flash; do not copy this logic into consumers.

Use the shared MotionToggle beside the theme control on every website. Page entries and content changes use useMdkReveal or the specialized MDK controllers. Respect system reduction and the saved preference; keep motion recipes in MDK. Do not add promotional repository links to the common shell.
