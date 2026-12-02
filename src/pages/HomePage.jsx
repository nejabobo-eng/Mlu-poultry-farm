import Hero from '../components/Hero'
import Products from '../components/Products'
import Contact from '../components/Contact'
import About from '../components/About'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import products from '../data/products'
import '../styles/Header.css'

export default function HomePage() {
  return (
    <div className="app">
      <div>
        <Hero />
        <section className="why-choose-us">
          <p className="section-kicker">The Mlu promise</p>
          <h2>Why choose us</h2>
          <div className="features">
            <div><strong>Quality products</strong><span>Raised and supplied with care</span></div>
            <div><strong>Reliable service</strong><span>Consistent local supply</span></div>
            <div><strong>Customer focused</strong><span>Helpful support from enquiry to order</span></div>
          </div>
        </section>

        <Products products={products} />
        <Gallery />
        <About />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
