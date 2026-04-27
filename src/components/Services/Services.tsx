const services = [
  {
    title: 'Interior Rumah',
    description: 'Gaya minimalis, modern, hingga klasik untuk ruang yang nyaman dan berkarakter.',
  },
  {
    title: 'Interior Kantor',
    description: 'Ruang kerja profesional dan ergonomis untuk meningkatkan fokus serta citra bisnis.',
  },
  {
    title: 'Interior Toko',
    description: 'Penataan simpel dan elegan agar produk tampil lebih kuat dan pelanggan betah.',
  },
  {
    title: 'Renovasi Eksterior & Umum',
    description: 'Pembaruan fasad, area transisi, dan kebutuhan renovasi menyeluruh lainnya.',
  },
]

export function Services() {
  return (
    <section id="layanan" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">Layanan</span>
          <h2>Solusi desain dan renovasi untuk rumah, kantor, hingga area komersial.</h2>
          <p>
            Setiap layanan dirancang agar estetika, fungsi, dan efisiensi biaya
            berjalan seimbang.
          </p>
        </div>

        <div className="card-grid">
          {services.map((service, index) => (
            <article key={service.title} className="service-card">
              <span className="service-index">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
