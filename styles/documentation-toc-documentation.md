# documentation-toc
Styles the shared reader rail, section markers and responsive navigation.

- `documentation-toc.css` — Styles the shared reader rail, section markers and responsive navigation.

This stylesheet owns data-ds-reader geometry and data-ds-toc appearance: labeled desktop navigation, compact marker rail and horizontal mobile navigation share the same breakpoints across consumers. It reserves header and rail space in the scrolling surface, keeps the reading column clear of labels, and disables smooth scrolling for reduced motion. Consumer styles may format their article content, not replace TOC layout or behavior.

The TOC requires the installed MDK `motion.css` stylesheet in addition to its own appearance rules. Import `@tobiasoberpaul/mdk/motion.css` before mounting transitions; asset-copy builds must resolve and copy that stylesheet from the installed peer and link it on every TOC page. Do not copy individual token values.
