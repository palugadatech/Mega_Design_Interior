const testimonials = [
  'Abis desain rumah pake jasa ini, keren hasilnya. pekerjanya informatif banget. buat harga oke lah',
  'Desain interior tokonya simpel tapi elegan. Penataan ruangnya rapi, pencahayaan pas, dan nuansanya bikin pelanggan betah.',
  'Keren, amanah, rekomendasi design rumah ya juga cakep cakep.',
]

export function Testimonial() {
  return (
    <section id="testimoni" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">Testimoni</span>
          <h2>Ulasan yang menekankan hasil desain, komunikasi, dan rasa percaya.</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((quote, index) => (
            <article key={quote} className="testimonial-card">
              <div className="stars" aria-label="5 dari 5 bintang">
                ★★★★★
              </div>
              <p>{quote}</p>
              <strong>Reviewer {index + 1}</strong>
              <span>Google Maps</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
