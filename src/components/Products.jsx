export default function Products({ products = [] }) {
  return (
    <section className="products">
      <div className="section-header">
        <h2>Our Products</h2>
        <p>Clear farm prices. Enquire only when the price works for you.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <img src={product.image || 'https://via.placeholder.com/400x300?text=Image+Placeholder'} alt={product.name} loading="lazy" />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-pricing" aria-label={`${product.name} price`}>
                <span className="product-price">{product.price}</span>
                <span className="product-price-note">{product.priceNote}</span>
              </div>
              <div className="product-actions">
                <a href="/contact" className="btn-secondary">Enquire</a>
                <a href="/contact" className="btn-primary">Order now</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
