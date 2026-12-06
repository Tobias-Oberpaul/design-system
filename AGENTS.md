# Shared product design system
Keep all source, documentation and UI copy in English.

Read [local navigation](design-system-documentation.md) before changes. Shared tokens and shadcn/ui primitives belong here; product behavior, data access, content and MDK-specific example adapters stay in consumers. Framework-neutral styles must work without React. Do not copy shared sources into consumers; build assets from the pinned package. Keep meaningful motion in MDK, which is an optional peer used only by the documentation TOC.

Maintain sibling group documentation and directory navigation using the Product Assistant convention. Run `npm run --silent docs:finish` after file changes, and build and test after changing the package. Check consumers affected by shared changes. Preserve shadcn/ui attribution.
