// =====================================================
// Cart.jsx — Shopping cart page
// =====================================================
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, totalItems, totalPrice, increase, decrease, remove } = useCart();
  const navigate = useNavigate();

  // Delivery fee: free above ₹499
  const deliveryFee = totalPrice >= 499 ? 0 : 40;
  const grandTotal  = totalPrice + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some delicious food to get started!</p>
          <button
            className="btn btn-primary"
            style={{ marginTop: '1.5rem' }}
            onClick={() => navigate('/')}
          >
            Browse Food
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="section-title">🛒 Your <span>Cart</span> ({totalItems} items)</h2>

      <div className="cart-page">
        {/* Cart Items List */}
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop'; }}
              />

              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">₹{item.price} each</div>
                <div style={{ marginTop: '0.4rem', color: '#718096', fontSize: '0.85rem' }}>
                  Subtotal: <strong style={{ color: '#ff6b35' }}>₹{item.price * item.quantity}</strong>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="qty-controls">
                <button className="qty-btn" onClick={() => decrease(item.id)}>−</button>
                <span className="qty-value">{item.quantity}</span>
                <button className="qty-btn" onClick={() => increase(item.id)}>+</button>
              </div>

              {/* Remove Button */}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => remove(item.id)}
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="order-summary">
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>{deliveryFee === 0 ? '🎉 Free' : `₹${deliveryFee}`}</span>
          </div>

          {deliveryFee > 0 && (
            <p style={{ fontSize: '0.78rem', color: '#718096', marginBottom: '0.5rem' }}>
              Add ₹{499 - totalPrice} more for free delivery!
            </p>
          )}

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{grandTotal}</span>
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '1rem', padding: '0.75rem' }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout →
          </button>

          <button
            className="btn btn-outline"
            style={{ width: '100%', marginTop: '0.75rem' }}
            onClick={() => navigate('/')}
          >
            ← Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
