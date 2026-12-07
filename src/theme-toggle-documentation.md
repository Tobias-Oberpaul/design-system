# theme-toggle
Provide the accessible color-theme control included by every ProductHeader.

`theme-toggle.jsx` renders one Dark mode toggle button with aria-pressed, a descriptive action title and shared Sun/Moon icons. Initial server markup stays hydration-safe; root theme state comes from the head initializer. The component persists explicit choices, follows OS changes before a choice, and reacts to same-origin storage events. It works when storage is denied. Optional theme/onThemeChange props synchronize application-owned preview state without duplicating the control.
