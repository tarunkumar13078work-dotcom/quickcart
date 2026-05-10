import ProductCard from "./ProductCard"
import "../styles/ProductList.css"

function ProductList({ products, onAddToCart }) {
  return (
    <section className="product-list" aria-labelledby="product-list-title">
      <div className="product-list__header">
        <h2 className="product-list__title" id="product-list-title">
          Featured Finds
        </h2>
        <p className="product-list__subtitle">
          Curated essentials for work, home, and play.
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductList
