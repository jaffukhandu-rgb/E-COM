export function SiteHeader() {
  return <header className="site-header">
    <nav aria-label="Main navigation" className="nav-capsule">
      <a href="#main-content" className="brand-wordmark" aria-label="Spraylite home">Spray<span>lite.</span></a>
      <a className="nav-link" href="#shop">Shop the range <span aria-hidden="true">↗</span></a>
    </nav>
  </header>;
}
