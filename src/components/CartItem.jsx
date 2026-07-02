import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../store/CartSlice';

function CartItem({ onContinueShopping, onNavigateHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Totals calculations
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCostAmount = cartItems.reduce((acc, item) => acc + (item.cost * item.quantity), 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleDelete = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    alert("Checkout Feature Coming Soon!");
  };

  return (
    <div>
      {/* Standalone header sync for Cart Page view */}
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <div className="nav-links">
          <button onClick={onNavigateHome}>Home</button>
          <button onClick={onContinueShopping}>Plants</button>
          <button className="cart-icon-container" style={{ color: '#a3e635' }}>
            🛒 Cart <span className="cart-badge">{totalItemsCount}</span>
          </button>
        </div>
      </nav>

      <div className="cart-container">
        <div className="cart-summary">
          <h3>Total Plants in Cart: {totalItemsCount}</h3>
          <h3>Total Cost: ${totalCostAmount}</h3>
        </div>

        {cartItems.length === 0 ? (
          <p style={{ textAlign: 'center', margin: '40px 0', fontSize: '1.2rem' }}>Your shopping cart is empty.</p>
        ) : (
          <div>
            {cartItems.map((item, idx) => (
              <div key={idx} className="cart-item-row">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>Unit Price: ${item.cost}</p>
                  <p style={{ fontWeight: '600' }}>Subtotal: ${item.cost * item.quantity}</p>
                </div>
                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => handleDecrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => handleIncrement(item)}>+</button>
                </div>
                <button className="delete-btn" onClick={() => handleDelete(item.name)}>Delete</button>
              </div>
            ))}
          </div>
        )}

        <div className="cart-actions">
          <button className="continue-btn" onClick={onContinueShopping}>Continue Shopping</button>
          <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;