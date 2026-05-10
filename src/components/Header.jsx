import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/Header.css'

function Header() {
  const { getTotalItems, toggleCart } = useCart()
  const cartItemCount = getTotalItems()

  return (
    <header className="header">
      <div className="header__content">
        <div className="header__intro">
          <h1 className="header__title">🛒 QuickCart</h1>
          <p className="header__subtitle">Your one-stop shop for everything</p>
        </div>
        <nav className="header__nav">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/category/Electronics">Electronics</Link></li>
            <li><Link to="/category/Accessories">Accessories</Link></li>
            <li><Link to="/category/Home">Home</Link></li>
            <li><Link to="/category/Sports">Sports</Link></li>
          </ul>
        </nav>
        <div className="header__actions">
          <Link to="/cart" className="header__cart-link">
            View Cart
          </Link>
          <button
            type="button"
            className="header__cart-button"
            onClick={toggleCart}
            aria-label="Open shopping cart"
          >
            <svg
              className="header__cart-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 .002 4A2 2 0 0 0 17 18zM6.2 5l.4 2H21l-1.7 7.2a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.6L5.3 4H3a1 1 0 1 1 0-2h3.1a1 1 0 0 1 1 .8L7.4 4H22a1 1 0 0 1 1 1.2l-2 8.3a4 4 0 0 1-3.8 3H9a4 4 0 0 1-3.9-3.1L4.2 6H3a1 1 0 1 1 0-2h3.2z" />
            </svg>
            {cartItemCount > 0 ? (
              <span className="header__cart-badge" aria-label={`${cartItemCount} items in cart`}>
                {cartItemCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
