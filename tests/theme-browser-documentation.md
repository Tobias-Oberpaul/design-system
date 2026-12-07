# theme-browser
Verify the actual shared theme control and preference lifecycle across supplied consumer URLs.

`theme-browser.mjs` checks identical switch metrics on every page at desktop and mobile widths, one accessible toggle, dark defaults even on a light OS, persistence, reloads, keyboard activation, absence of hydration errors and horizontal overflow. It blocks application scripts to prove the head initializer applies the preference before React, then checks that OS changes cannot replace the dark default, same-origin navigation and denied storage. Run explicitly with test:theme and the consumer page URLs.
