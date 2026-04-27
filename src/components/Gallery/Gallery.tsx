const galleryItems = [
  {
    title: 'Living Room Luxury',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Warm Office Corner',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Boutique Display',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Refined Dining Area',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Facade Renovation',
    image:
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Bedroom Atmosphere',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
]

export function Gallery() {
  return (
    <section id="galeri" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">Galeri Dummy</span>
          <h2>Referensi visual untuk menunjukkan karakter desain yang mewah dan rapi.</h2>
          <p>Foto saat ini masih menggunakan placeholder bertema luxury interior design.</p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article key={item.title} className="gallery-card">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-overlay">
                <span>{item.title}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
