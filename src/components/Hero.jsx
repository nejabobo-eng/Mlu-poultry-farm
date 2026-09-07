export default function Hero() {
  const scrollToProducts = () => {
    document.querySelector('.products')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('.contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-image" aria-hidden="true"></div>
      <div className="hero-overlay" aria-hidden="true"></div>

      <div className="hero-inner">
        <div className="hero-logo-panel">
          <img className="hero-logo" src="/images/logo/mlu-poultry-farm-logo.png" alt="Mlu Poultry Farm (Pty) Ltd — Quality, Integrity, Growth" fetchPriority="high" />
        </div>

        <div className="hero-content">
          <p className="hero-eyebrow">Ndwedwe • KwaZulu-Natal</p>
          <h1 id="hero-title">Quality poultry.<br />Grown with care.</h1>

          <p className="hero-intro">
            Reliable broilers, day-old chicks, fertile eggs and organic fertilizer for homes, farmers and local traders.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={scrollToProducts}>Explore our products</button>
            <button className="btn-secondary" onClick={scrollToContact}>Get in touch</button>
          </div>
        </div>
      </div>
    </section>
  )
}
