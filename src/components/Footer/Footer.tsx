const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Ruko+Jl.+Sultan+Agung+KAV.51+No.26,+RT.4%2FRW.006,+Medan+Satria,+Kota+Bekasi,+Jawa+Barat+17182'

export function Footer() {
  return (
    <footer id="kontak" className="site-footer">
      <div className="container footer-grid">
        <div>
          <span className="section-label">Mega Design Interior</span>
          <p>
            Ruko Jl. Sultan Agung KAV.51 No.26, RT.4/RW.006, Medan Satria,
            Kota Bks, Jawa Barat 17182.
          </p>
        </div>
        <div className="footer-links">
          <a href="https://wa.me/62811899235" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="https://vt.tiktok.com/" target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a href={mapsUrl} target="_blank" rel="noreferrer">
            Google Maps
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© 2024 Mega Design Interior.</p>
        </div>
      </div>
    </footer>
  )
}
