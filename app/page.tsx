import SiteHeader from "./components/SiteHeader";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="studioHome shell">
        <div className="studioHomeIntro">
          <img src="/TransparentLogoRS.png" alt="" className="homeStudioLogo" />
          <h1>Ryukuma Studios</h1>
          <p>Roblox game development, assets and creative work.</p>
        </div>
        <div className="destinationGrid">
          <a className="destinationCard" href="/shop">
            <div className="destinationImage"><img src="/DarkFantasyCathedralThumbnail3.png" alt="" /></div>
            <div className="destinationBody">
              <h2>Shop</h2>
              <p>Explore Roblox-ready maps, models and systems.</p>
              <span className="destinationAction">Browse shop <span aria-hidden="true">→</span></span>
            </div>
          </a>
          <a className="destinationCard" href="/portfolio">
            <div className="destinationImage"><img src="/portfolio/medieval-fortress-1.png" alt="" /></div>
            <div className="destinationBody">
              <h2>Portfolio</h2>
              <p>Explore our past projects, builds, scripting and more.</p>
              <span className="destinationAction">View portfolio <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
      </section>
      <footer className="footer shell"><div className="brand footerBrand"><img className="brandLogo" src="/RyukumaFavicon.png" alt="" aria-hidden="true" /><span>RYUKUMA STUDIOS</span></div><p>© 2026 Ryukuma Studios</p></footer>
    </main>
  );
}
