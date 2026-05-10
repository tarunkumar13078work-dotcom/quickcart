import { useState } from 'react'
import SearchBar from './SearchBar'
import ProductList from './ProductList'
import { products } from '../data/products'

function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="main-content">
      <section className="home-section">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <ProductList products={filteredProducts} />
      </section>
    </main>
  )
}

export default HomePage
