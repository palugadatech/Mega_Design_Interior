const navItems = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#hero" aria-label="Mega Design Interior">
          <span className="brand-mark">MD</span>
          <span>
            <strong>Mega Design Interior</strong>
            <small>Interior, Eksterior, Renovasi</small>
          </span>
        </a>

        <nav className="nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="button button-primary header-cta"
          href="https://wa.me/62811899235"
          target="_blank"
          rel="noreferrer"
        >
          Konsultasi Gratis
        </a>
      </div>
    </header>
  )
}
