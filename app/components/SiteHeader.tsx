type Section = "shop" | "portfolio" | "contact" | "terms";
export default function SiteHeader({active}: {active?: Section}) {
  return (
    <header className="nav shell studioNav">
      <a className="brand" href="/" aria-label="Ryukuma Studios home"><img className="brandLogo" src="/TransparentLogoRS.png" alt="" aria-hidden="true" /><span>RYUKUMA STUDIOS</span></a>
      <nav className="navLinks studioNavLinks" aria-label="Main navigation">
        <div className="mainDestinations">
          <a href="/shop" className={active === "shop" ? "sectionActive" : undefined} aria-current={active === "shop" ? "location" : undefined}>Shop</a>
          <a href="/portfolio" className={active === "portfolio" ? "sectionActive" : undefined} aria-current={active === "portfolio" ? "page" : undefined}>Portfolio</a>
        </div>
        <div className="supportLinks">
          <a href="/contact" aria-current={active === "contact" ? "page" : undefined}>Contact Us</a>
          <a href="/terms" aria-current={active === "terms" ? "page" : undefined}>Terms &amp; Refunds</a>
        </div>
      </nav>
    </header>
  );
}
