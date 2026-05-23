export function Hero() {
  return (
    <section id="hero" className="hero shell">
      <div className="hero-copy">
        <span className="eyebrow">Nouveau lancement</span>
        <h1>Beauté consciente, éclat durable.</h1>
        <p>
          Découvrez une collection de soins premium qui sublime la peau avec une
          texture légère et une fragrance délicate.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#products">
            Voir les best-sellers
          </a>
          <a className="button button-secondary" href="#footer">
            Nous contacter
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-card">
          <div className="hero-badge">Edition limitée</div>
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80"
            alt="Produit cosmétique premium"
          />
        </div>
      </div>
    </section>
  );
}
