export default function Home() {
  return (
    <main className="home">
      <div className="home__glow home__glow--one" aria-hidden="true" />
      <div className="home__glow home__glow--two" aria-hidden="true" />

      <nav className="topbar" aria-label="Navigation principale">
        <a className="brand" href="/" aria-label="Nounous Kankpe, accueil">
          <span className="brand__mark" aria-hidden="true">K</span>
          <span>Nounous <strong>Kankpe</strong></span>
        </a>
        <div className="location"><span aria-hidden="true">⌖</span><span className="location__place">Cotonou, Bénin</span><a href="/connexion">Se connecter</a><a href="/connexion/admin">Admin</a></div>
      </nav>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow"><span className="eyebrow__dot" /> La garde d’enfant en toute confiance</p>
          <h1 id="hero-title">Le bon lien pour <span>grandir sereinement.</span></h1>
          <p className="hero__description">Des nounous de confiance, vérifiées, près de chez vous</p>

          <div className="hero__actions">
            <a className="button button--primary" href="/nounous">
              Je cherche une nounou <span aria-hidden="true">→</span>
            </a>
            <a className="button button--secondary" href="/inscription/nounou">
              Je suis nounou <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="trust-note">
            <span className="trust-note__icon" aria-hidden="true">✓</span>
            <span>Des familles et des nounous réunies avec soin</span>
          </div>
        </div>

        <div className="hero__visual" aria-label="Un espace chaleureux pour les familles">
          <div className="sun" />
          <div className="arch">
            <div className="arch__sky" />
            <div className="arch__hill arch__hill--back" />
            <div className="arch__hill arch__hill--front" />
            <div className="plant plant--left"><i /><i /><i /><b /></div>
            <div className="plant plant--right"><i /><i /><i /><b /></div>
            <div className="figure figure--adult"><div className="figure__head" /><div className="figure__body" /><div className="figure__arm" /></div>
            <div className="figure figure--child"><div className="figure__head" /><div className="figure__body" /><div className="figure__arm" /></div>
            <span className="sparkle sparkle--one">✳</span>
            <span className="sparkle sparkle--two">✦</span>
          </div>
          <div className="visual-card">
            <span className="visual-card__icon" aria-hidden="true">♡</span>
            <span><strong>Chaque famille est unique.</strong><small>La confiance commence ici.</small></span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>Un lien précieux, tout près de chez vous.</span>
        <span className="footer__ornament" aria-hidden="true">✳ &nbsp; Cotonou &nbsp; ✳</span>
      </footer>
    </main>
  );
}
