export default function Products({ products = [] }) {
  return (
    <section className="products">
      <div className="section-header">
        <h2>Our Products</h2>
      </div>

      <div className="section-header">
        <h3>Our Pig Breeds and Genetics</h3>
        <p>At Mlu Poultry Farm, we use Landrace and Camborough (PIC) genetics in our piggery.</p>
        <p><strong>Camborough (PIC)</strong> – A commercial hybrid maternal pig line developed for high fertility, large litters, rapid growth and efficient feed conversion in its offspring.</p>
        <p><strong>Landrace</strong> – A recognised pig breed characterised by its long body, drooping ears, excellent mothering ability and high reproductive performance.</p>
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
