
const features = [
  {
    number: "01",
    title: "Verify authenticity",
    description:
      "Scan a product and check its identity, origin and verification history.",
    icon: "✓",
  },
  {
    number: "02",
    title: "Track ownership",
    description:
      "Follow a product through its journey from manufacturer to its current owner.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Transfer securely",
    description:
      "Use a two-party confirmation process to make product custody transfers accountable.",
    icon: "⇄",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="/" className="brand" aria-label="SMAILL home">
          <span className="brand-mark">S</span>
          <span>SMAILL<span className="brand-period">.</span></span>
        </a>

        <nav className="main-nav">
          <a href="#how-it-works">How it works</a>
          <a href="#portals">Who it's for</a>
          <a href="#pi-network">Pi Network</a>
        </nav>

        <div className="header-auth">
          <a href="/login" className="header-login">
            Login
          </a>
          <a href="/register" className="header-cta">
            Register <span>↗</span>
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            PRODUCT TRUST. MADE TRACEABLE.
          </div>

          <h1>
            Every product has a story.
            <br />
            <span>Make it verifiable.</span>
          </h1>

          <p className="hero-description">
            SMAILL connects products to their identities, tracks ownership
            and helps businesses and consumers build trust at every stage
            of a product's journey.
          </p>

          <div className="hero-actions">
            <a href="/register" className="button-primary">
              Get Started <span>→</span>
            </a>
            <a href="/login" className="button-secondary">
              Login to SMAILL
            </a>
          </div>

          <div className="hero-proof">
            <span className="proof-icon">✓</span>
            Product verification
            <span className="proof-divider">·</span>
            Ownership tracking
            <span className="proof-divider">·</span>
            Secure transfers
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="product-card">
            <div className="product-card-top">
              <span className="mini-label">SMAILL PRODUCT IDENTITY</span>
              <span className="verified-pill">
                <span>✓</span> VERIFIED
              </span>
            </div>

            <div className="product-art">
              <div className="product-orbit orbit-one" />
              <div className="product-orbit orbit-two" />
              <div className="product-symbol">S</div>
              <span className="art-caption">AUTHENTICITY STARTS HERE</span>
            </div>

            <div className="product-details">
              <div>
                <span className="detail-label">PRODUCT STATUS</span>
                <strong>Identity registered</strong>
              </div>
              <span className="detail-check">✓</span>
            </div>

            <div className="product-divider" />

            <div className="product-footer">
              <span>PRODUCT JOURNEY</span>
              <span className="journey-line">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>TRACEABLE</span>
            </div>
          </div>

          <div className="floating-note note-top">
            <span className="floating-icon">✓</span>
            <span>
              <strong>Identity verified</strong>
              <small>Trust starts with proof</small>
            </span>
          </div>

          <div className="floating-note note-bottom">
            <span className="floating-icon transfer-icon">⇄</span>
            <span>
              <strong>Ownership tracked</strong>
              <small>Every handover matters</small>
            </span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <span>ONE PLATFORM</span>
        <strong>Products</strong>
        <span className="strip-cross">✳</span>
        <strong>Businesses</strong>
        <span className="strip-cross">✳</span>
        <strong>Consumers</strong>
        <span className="strip-cross">✳</span>
        <strong>Trust</strong>
      </section>

      <section className="section features-section" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">THE SMAILL EXPERIENCE</span>
          <h2>Trust throughout the product journey.</h2>
          <p>
            From the moment a product is registered to every change of
            ownership, SMAILL helps make its journey visible.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top">
                <span className="feature-number">{feature.number}</span>
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section portals-section" id="portals">
        <div className="section-heading">
          <span className="eyebrow">ONE ECOSYSTEM, TWO EXPERIENCES</span>
          <h2>Choose your SMAILL experience.</h2>
          <p>
            Whether you make products or buy them, SMAILL gives you the
            tools to participate in a more transparent product ecosystem.
          </p>
        </div>

        <div className="portal-grid">
          <article className="portal-card business-card">
            <span className="portal-tag">FOR BUSINESSES</span>
            <div className="portal-symbol">▦</div>
            <h3>Manage products. Build trust.</h3>
            <p>
              Register products, manage your organization, track inventory
              and handle secure ownership transfers.
            </p>
            <a href="/business" className="portal-link">
              Enter business portal <span>→</span>
            </a>
          </article>

          <article className="portal-card consumer-card">
            <span className="portal-tag">FOR CONSUMERS</span>
            <div className="portal-symbol">⌕</div>
            <h3>Scan products. Know more.</h3>
            <p>
              Verify product authenticity, explore product history and
              follow ownership information.
            </p>
            <a href="/consumer" className="portal-link">
              Enter consumer portal <span>→</span>
            </a>
          </article>
        </div>
      </section>

      <section className="pi-section" id="pi-network">
        <div>
          <span className="eyebrow">BUILT WITH THE FUTURE IN MIND</span>
          <h2>Designed for the Pi Network ecosystem.</h2>
          <p>
            SMAILL is being developed with Pi Network integration as an
            important part of its roadmap, including Pi-based identity
            and payment experiences where appropriate.
          </p>
        </div>
        <div className="pi-mark">π</div>
      </section>

      <footer className="site-footer">
        <a href="/" className="brand footer-brand">
          <span className="brand-mark">S</span>
          <span>SMAILL<span className="brand-period">.</span></span>
        </a>
        <span>Product identity. Ownership. Trust.</span>
        <span>© 2026 SMAILL</span>
      </footer>
    </main>
  );
}
