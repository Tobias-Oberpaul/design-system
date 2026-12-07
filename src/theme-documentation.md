# theme
Resolve, apply and initialize the shared persistent color theme.

`theme.js` exports preferredTheme, savedTheme, applyTheme, storeTheme, themeStorageKey and themeInitializationScript. The origin-wide product-design-theme key accepts only light or dark; otherwise dark is the default, independent of the OS color scheme. Storage failures fall back safely. The initialization script runs in the document head before styles and hydration, matching the runtime resolver without requiring React or a network request. Theme classes, data-theme and color-scheme stay synchronized.

The head initializer also sets data-reduced-motion from the saved motion preference and OS setting before content can animate.
