const features = [
  "All models custom-made in Blender by Ryukuma Studios.",
  "Includes .blend, .fbx, and .rbxl files.",
  "Optimized for Roblox.",
];

export default function DarkFantasyCathedralPage() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="/"><img className="brandLogo" src="/TransparentLogoRS.png" alt="" aria-hidden="true" /><span>RYUKUMA STUDIOS</span></a>
        <nav className="navLinks"><a href="/">Home</a><a href="/contact">Contact Us</a><a href="/terms">Terms &amp; Refunds</a></nav>
      </header>
      <section className="detailPage shell">
        <a className="backButton" href="/" aria-label="Back to store">‹</a>
        <div className="detailTop">
          <div><div className="eyebrow">MAP</div><h1>Dark Fantasy Cathedral</h1></div>
          <div className="price">$50.00 <span>USD</span><span className="robuxPrice">R$15000</span></div>
        </div>
        <div className="detailGrid">
          <div className="videoCard">
            <iframe className="demoVideo" src="https://www.youtube.com/embed/MLt5u0L_hYA" title="Dark Fantasy Cathedral Demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          </div>
          <div className="detailsCard">
            <p className="detailsLead">A detailed dark fantasy cathedral featuring custom Gothic architecture, built for Roblox.</p>
            <ul className="featureList">{features.map((feature) => <li key={feature}><span className="check">✓</span><span>{feature}</span></li>)}</ul>
            <p className="robuxInfo">Paying with Robux? Price: <strong>R$15000</strong>. Do not use the checkout below. You must cover the Roblox tax. <a href="/contact">Contact us</a> on Discord instead.</p>
            <form action="/api/checkout" method="POST">
              <input type="hidden" name="productId" value="dark-fantasy-cathedral" />
              <label className="termsAgreement">
                <input type="checkbox" name="termsAccepted" value="2026-10-24" required />
                <span>I have read and agree to the <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Use &amp; Refund Policy</a>, including the digital-product refund policy.</span>
              </label>
              <button className="buyButton" type="submit"><span>Buy with USD — $50.00</span><span>→</span></button>
            </form>
            <p className="purchaseNote">Digital product. Sales are generally final once delivered, except where required by law or covered by our Refund Policy. Secure USD checkout through Stripe.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
