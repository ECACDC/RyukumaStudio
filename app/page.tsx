import SiteHeader from "./components/SiteHeader";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="studioHome shell">
        <div className="studioHomeIntro">
          <div className="studioHomeCopy">
            <h1>Ryukuma<br className="heroBreak" /> Studios<span className="accentPeriod">.</span></h1>
            <p>Roblox game development, worlds, assets and systems.</p>
          </div>
        </div>
        <div className="destinationGrid">
          <a className="destinationCard" href="/shop">
            <div className="destinationImage"><img src="https://img.youtube.com/vi/MLt5u0L_hYA/maxresdefault.jpg" alt="" /></div>
            <div className="destinationBody">
              <div><h2>Shop</h2><p>Roblox-ready maps, models and systems.</p></div>
              <span className="destinationAction" aria-hidden="true">↗</span>
            </div>
          </a>
          <a className="destinationCard" href="/portfolio">
            <div className="destinationImage"><img src="/portfolio/TwistedLime1.png" alt="" /></div>
            <div className="destinationBody">
              <div><h2>Portfolio</h2><p>Our builds, scripting, UI and creative work.</p></div>
              <span className="destinationAction" aria-hidden="true">↗</span>
            </div>
          </a>
        </div>
      </section>
      <footer className="footer shell"><div className="brand footerBrand"><img className="brandLogo" src="/RyukumaFavicon.png" alt="" aria-hidden="true" /><span>RYUKUMA STUDIOS</span></div><p>© 2026 Ryukuma Studios</p></footer>
    </main>
  );
}
