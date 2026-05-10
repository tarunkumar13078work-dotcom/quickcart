import "../styles/CartSidebar.css"

function CartSidebar({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const totalPrice = cart
    .reduce((total, item) => total + item.price * item.quantity, 0)
    .toFixed(2)

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "cart-overlay--visible" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`cart-sidebar ${isOpen ? "cart-sidebar--open" : ""}`}
        aria-hidden={!isOpen}
      >
        <header className="cart-sidebar__header">
          <h2 className="cart-sidebar__title">Your Cart</h2>
          <button
            type="button"
            className="cart-sidebar__close"
            onClick={onClose}
            aria-label="Close cart"
          >
            x
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="cart-sidebar__empty">
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="cart-sidebar__items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item__image"
                    loading="lazy"
                  />

                  <div className="cart-item__content">
                    <h3 className="cart-item__name">{item.name}</h3>
                    <p className="cart-item__price">${item.price.toFixed(2)}</p>

                    <div className="cart-item__controls">
                      <button
                        type="button"
                        className="cart-item__quantity-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        -
                      </button>
                      <span className="cart-item__quantity">{item.quantity}</span>
                      <button
                        type="button"
                        className="cart-item__quantity-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item__actions">
                    <p className="cart-item__subtotal">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <footer className="cart-sidebar__footer">
              <div className="cart-sidebar__total-row">
                <span>Total</span>
                <strong>${totalPrice}</strong>
              </div>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}

export default CartSidebar
