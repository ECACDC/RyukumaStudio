import SiteHeader from "../components/SiteHeader";

export const metadata = { title: "Shop | Ryukuma Studios" };

const products = [
  {
    name: "Combat System",
    usd: "$5.99",
    robux: "R$2999",
    href: "/products/combat-system",
    preview: "/tsb-combat-system-cover.png",
  },
  {
    name: "Sword Pack",
    usd: "$5.99",
    robux: "R$2999",
    href: "/products/sword-pack",
    preview: "/sword-pack-cover.jpg",
  },
  {
    name: "Fantasy Lobby Map",
    usd: "$19.99",
    robux: "R$6999",
    href: "/products/map-one",
    preview: "/fantasy-map-lobby-cover.png",
  },
  {
    name: "Horror Facility",
    usd: "$9.99",
    robux: "R$3999",
    href: "/products/horror-facility",
    preview: "https://img.youtube.com/vi/qPPLc4leNi4/maxresdefault.jpg",
  },
  {
    name: "Dark Fantasy Cathedral",
    usd: "$50.00",
    robux: "R$15000",
    href: "/products/dark-fantasy-cathedral",
    preview: "/DarkFantasyCathedralThumbnail3.png",
  },
];

export default function Shop() {
  return (
    <main>
      <SiteHeader active="shop" />

      <section className="pageHero shopHero shell">
        <div>
          <h1>Asset Store<span className="accentPeriod">.</span></h1>
          <p>Browse Roblox-ready systems, packs and environments.</p>
        </div>
        <img className="pageHeroLogo" src="/TransparentLogoRS.png" alt="" />
      </section>

      <section className="catalog shell">
        <div className="assetGrid">
          {products.map((product) => (
            <a className="assetCard" href={product.href} key={product.name}>
              <div className="assetPreview">
                <img src={product.preview} alt={product.name} />
              </div>
              <div className="assetInfo">
                <div className="assetName">{product.name}</div>
                <div className="assetPrice"><strong>{product.usd}</strong>{product.robux && <span>{product.robux}</span>}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="footer shell">
        <div className="brand footerBrand">
          <img className="brandLogo" src="/RyukumaFavicon.png" alt="" aria-hidden="true" />
          <span>RYUKUMA STUDIOS</span>
        </div>
        <p>© 2026 Ryukuma Studios</p>
      </footer>
    </main>
  );
}
