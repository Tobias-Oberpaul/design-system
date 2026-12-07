import {MotionToggle} from './motion-toggle.jsx';
import {ThemeToggle} from './theme-toggle.jsx';
export function ProductHeader({ headerRef, brand, navigation, actions, navigationLabel = "Product pages", overlay = false, theme, onThemeChange, reducedMotion, onReducedMotionChange, ...props }) {
  return <header ref={headerRef} data-ds-header="" data-header-overlay={overlay || undefined} {...props}>
    <div className="shell-title">
      <div data-header-brand="">{brand}</div>
      <nav data-header-nav="" aria-label={navigationLabel} className="shell-view-group aip-header-navigation">
        {navigation}
      </nav>
    </div>
    <div data-header-actions="" className="shell-switches"><ThemeToggle theme={theme} onThemeChange={onThemeChange}/><MotionToggle reducedMotion={reducedMotion} onReducedMotionChange={onReducedMotionChange}/>{actions}</div>
  </header>;
}
