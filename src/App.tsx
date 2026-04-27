import './App.css'
import { About } from './components/About/About'
import { CTA } from './components/CTA/CTA'
import { Footer } from './components/Footer/Footer'
import { Gallery } from './components/Gallery/Gallery'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { FloatingWhatsApp } from './components/FloatingWhatsApp/FloatingWhatsApp'
import { Services } from './components/Services/Services'
import { Testimonial } from './components/Testimonial/Testimonial'

function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonial />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
