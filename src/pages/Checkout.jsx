// =====================================================
// Checkout.jsx — Checkout form + order confirmation
// =====================================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../services/api';

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ customerName: '', phone: '', address: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null); // set after successful order

  const deliveryFee = totalPrice >= 499 ? 0 : 40;
  const grandTotal  = totalPrice + deliveryFee;

  // Redirect to cart if cart is empty (and no confirmed order)
  if (cart.length === 0 && !confirmedOrder) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/')}>
            Browse Food
          </button>
        </div>
      </div>
    );
  }

  // --- Validation ---
  const validate = () => {
    const errs = {};
    if (!form.customerName.trim()) errs.customerName = 'Name is required';
    if (!form.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit phone number';
    }
    if (!form.address.trim()) errs.address = 'Delivery address is required';
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear field error on change
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  // --- Place Order ---
  const handlePlaceOrder = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);

    setLoading(true);
    setApiError('');
    try {
      const orderPayload = {
        customerName: form.customerName,
        phone: form.phone,
        address: form.address,
        items: cart.map((i) => ({ foodId: i.id, quantity: i.quantity })),
      };

      const res = await placeOrder(orderPayload);
      setConfirmedOrder(res.data.data);
      clearCart(); // Clear cart after successful order
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // --- Order Confirmation Screen ---
  if (confirmedOrder) {
    return (
      <div className="container">
        <div className="order-confirm">
          <div className="order-confirm-icon">🎉</div>
          <h2>Order Placed!</h2>
          <p>Thank you, <strong>{confirmedOrder.customerName}</strong>!</p>
          <p>Your order has been received and is being prepared.</p>
          <div className="order-id-badge">Order #{confirmedOrder.id}</div>
          <p style={{ color: '#718096', fontSize: '0.9rem' }}>
            Total Paid: <strong>₹{confirmedOrder.totalAmount}</strong>
          </p>
          <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Delivering to: {confirmedOrder.address}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/orders')}>
              📋 View Orders
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/')}>
              🍔 Order More
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Checkout Form ---
  return (
    <div className="container">
      <h2 className="section-title">📦 <span>Checkout</span></h2>

      <div className="checkout-page">
        {/* Delivery Form */}
        <div className="checkout-form-card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 700 }}>
            🏠 Delivery Details
          </h3>

          {apiError && <div className="error-msg">{apiError}</div>}

          {/* Customer Name */}
          <div className="form-group">
            <label htmlFor="customerName">Full Name *</label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              placeholder="Enter your name"
              value={form.customerName}
              onChange={handleChange}
              style={errors.customerName ? { borderColor: '#e53e3e' } : {}}
            />
            {errors.customerName && <span style={{ color: '#e53e3e', fontSize: '0.8rem' }}>{errors.customerName}</span>}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
              style={errors.phone ? { borderColor: '#e53e3e' } : {}}
            />
            {errors.phone && <span style={{ color: '#e53e3e', fontSize: '0.8rem' }}>{errors.phone}</span>}
          </div>

          {/* Address */}
          <div className="form-group">
            <label htmlFor="address">Delivery Address *</label>
            <textarea
              id="address"
              name="address"
              placeholder="House no, Street, City, Pincode"
              value={form.address}
              onChange={handleChange}
              style={errors.address ? { borderColor: '#e53e3e' } : {}}
            />
            {errors.address && <span style={{ color: '#e53e3e', fontSize: '0.8rem' }}>{errors.address}</span>}
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? '⏳ Placing Order...' : '🛒 Place Order'}
          </button>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Cart Summary</h3>

          {cart.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="summary-row">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? '🎉 Free' : `₹${deliveryFee}`}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{grandTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
