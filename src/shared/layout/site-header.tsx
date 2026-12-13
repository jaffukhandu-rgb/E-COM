import Image from "next/image";

export function SiteHeader() {
  return <header className="site-header">
    <nav aria-label="Main navigation" className="nav-capsule">
      <a href="#main-content" className="brand-logo" aria-label="Spraylite home">
        <Image src="/images/branding/logo.png" alt="Spraylite" width={64} height={55} loading="eager" unoptimized />
      </a>
      <div className="nav-center">
        <a href="#main-content">Home</a>
        <a href="#discover">Discover</a>
      </div>
      <a className="nav-shop" href="#shop">Collection <span aria-hidden="true">↗</span></a>
    </nav>
  </header>;
}
