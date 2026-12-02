import Products from '../components/Products'
import products from '../data/products'

export default function ProductsPage() {
  return (
	<div style={{ padding: '20px' }}>
	  <h1>Products</h1>
	  <Products products={products} />
	</div>
  )
}
