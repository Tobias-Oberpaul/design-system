# header-parity
Compare actual website header geometry, typography and border pixels across consumers.

`header-parity.mjs` accepts two or more running website URLs and checks the same shared header at desktop, intermediate and narrow viewports in light and dark themes. It compares computed styles, navigation alignment, hover behavior and the actual bottom-border pixels. Product labels and optional action content may differ; common geometry and styling may not. Run it explicitly after shared header or consumer styling changes. It needs a local Chrome installation and Playwright; it is not part of routine documentation maintenance.
