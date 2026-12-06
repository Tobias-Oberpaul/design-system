export function ProductHeader({ headerRef, brand, navigation, actions, navigationLabel = "Product pages", ...props }) {
  return <header ref={headerRef} {...props}>
    <div className="shell-title">
      {brand}
      <nav aria-label={navigationLabel} className="shell-view-group aip-header-navigation">
        {navigation}
      </nav>
    </div>
    <div className="shell-switches">{actions}</div>
  </header>;
}
