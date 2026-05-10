import { useParams } from 'react-router-dom'
import ProductList from './ProductList'
import { products } from '../data/products'

function CategoryPage() {
  const { category } = useParams()
  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase() === (category || '').toLowerCase()
  )

  return (
    <main className="main-content">
      <section className="category-section">
        <div className="category-header">
          <h1>{category} Products</h1>
          <p>Browse our collection of {category}</p>
        </div>
        <ProductList products={categoryProducts} />
      </section>
    </main>
  )
}

export default CategoryPage
