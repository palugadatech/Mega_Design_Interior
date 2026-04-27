export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-backdrop" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Bekasi Premium Interior Studio</span>
          <h1>Mega Design Interior: Transformasi Ruang dengan Sentuhan Eksklusif</h1>
          <p>
            Wujudkan hunian dan kantor impian Anda dengan desain yang simpel,
            elegan, dan fungsional.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="https://wa.me/62811899235"
              target="_blank"
              rel="noreferrer"
            >
              Konsultasi Gratis via WhatsApp
            </a>
            <a className="button button-secondary" href="#galeri">
              Lihat Inspirasi Desain
            </a>
          </div>
          <ul className="hero-points">
            <li>Amanah dalam pengerjaan</li>
            <li>Komunikasi informatif dari awal sampai selesai</li>
            <li>Desain mewah dengan biaya tetap efisien</li>
          </ul>
        </div>

        <div className="hero-card">
          <div className="hero-card-frame">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
              alt="Interior ruang tamu mewah dengan sentuhan hangat"
            />
          </div>
          <div className="hero-stat-grid">
            <article className="info-card">
              <strong>Desain Elegan</strong>
              <span>Minimalis, modern, klasik, dan tetap fungsional.</span>
            </article>
            <article className="info-card">
              <strong>Renovasi Menyeluruh</strong>
              <span>Interior, toko, kantor, hingga eksterior umum.</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
