import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import CartSidebar from './components/CartSidebar'
import HomePage from './components/HomePage'
import CategoryPage from './components/CategoryPage'
import CartPage from './components/CartPage'
import { CartProvider } from './context/CartContext'
import './styles/App.css'

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
          <CartSidebar />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
