# documentation-toc
Tracks visible sections and linked notes using accessible controls and reversible MDK marker motion.

- `documentation-toc.jsx` — Tracks visible sections and linked notes using accessible controls and reversible MDK marker motion.

Use the component inside a data-ds-reader element and pass stable root, article and header refs plus section IDs and titles. Section targets include their content so tracking remains accurate between headings. Optional backLink props preserve real links and modified-click behavior; onBack remains available for an application-owned navigation stack. Scrolling the rail must never scroll the article back to an earlier position.

The TOC requires the installed MDK `motion.css` stylesheet in addition to its own appearance rules. Import `@tobiasoberpaul/mdk/motion.css` before mounting transitions; asset-copy builds must resolve and copy that stylesheet from the installed peer and link it on every TOC page. Do not copy individual token values.
