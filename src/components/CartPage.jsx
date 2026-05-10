import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/CartPage.css'

function CartPage() {
  const navigate = useNavigate()
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart()
  const totalPrice = getTotalPrice()

  if (cart.length === 0) {
    return (
      <main className="main-content">
        <div className="cart-page__empty">
          <h1>Your Cart is Empty</h1>
          <p>Start shopping to add items to your cart</p>
          <button
            type="button"
            className="cart-page__continue-btn"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="main-content">
      <div className="cart-page">
        <h1>Shopping Cart</h1>

        <div className="cart-page__container">
          <div className="cart-page__items">
            {cart.map((item) => (
              <div className="cart-page__item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-page__item-image"
                />

                <div className="cart-page__item-details">
                  <h3>{item.name}</h3>
                  <p className="cart-page__item-price">${item.price.toFixed(2)}</p>
                  <p className="cart-page__item-category">{item.category}</p>
                </div>

                <div className="cart-page__item-controls">
                  <button
                    type="button"
                    className="cart-page__quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="cart-page__quantity">{item.quantity}</span>
                  <button
                    type="button"
                    className="cart-page__quantity-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-page__item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  type="button"
                  className="cart-page__remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-page__summary">
            <h2>Order Summary</h2>
            <div className="cart-page__summary-row">
              <span>Subtotal:</span>
              <span>${totalPrice}</span>
            </div>
            <div className="cart-page__summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="cart-page__summary-total">
              <strong>Total:</strong>
              <strong>${totalPrice}</strong>
            </div>
            <button
              type="button"
              className="cart-page__checkout-btn"
            >
              Proceed to Checkout
            </button>
            <button
              type="button"
              className="cart-page__continue-btn"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CartPage
