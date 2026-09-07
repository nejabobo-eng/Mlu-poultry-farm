import Hero from '../components/Hero'
import Products from '../components/Products'
import Contact from '../components/Contact'
import About from '../components/About'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import '../styles/Header.css'

const products = [
  {
    id: 1,
    name: 'Broiler Chickens',
    image: '/images/products/broiler-chickens/broiler-chickens-01.png',
    description: 'Fresh quality broilers for your table.'
  },
  {
    id: 2,
    name: 'Day-Old Chicks',
    image: '/images/products/day-old-chicks/day-old-chicks-01.jpg',
    description: 'Healthy broiler chicks for farmers.'
  },
  {
    id: 3,
    name: 'Fertile Eggs',
    image: '/images/products/fertile-eggs/fertile-eggs-01.jpg',
    description: 'Quality fertile eggs for incubation.'
  },
  {
    id: 4,
    name: 'Organic Fertilizer',
    image: '/images/products/organic-fertilizer/organic-fertilizer-01.webp',
    description: 'Poultry manure for agricultural use.'
  }
]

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
