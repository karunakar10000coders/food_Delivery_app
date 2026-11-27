// =====================================================
// Orders.jsx — Order history page
// =====================================================
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOrders } from '../services/api';

// Format ISO date string into a readable format
function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function Orders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getOrders();
        setOrders(res.data.data);
      } catch {
        setError('Could not load orders. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) {
    return (
      <div className="spinner-wrapper">
        <div className="spinner" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-msg">⚠️ {error}</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>No orders yet</h3>
          <p>Place your first order to see it here!</p>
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
      <h2 className="section-title">📋 Your <span>Orders</span></h2>

      <div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            {/* Order Header */}
            <div className="order-card-header">
              <div>
                <div className="order-card-id">Order #{order.id}</div>
                <div style={{ fontSize: '0.8rem', color: '#718096', marginTop: '2px' }}>
                  {formatDate(order.placedAt)}
                </div>
              </div>
              <div>
                <span
                  className={`order-status-badge ${order.status === 'Order Placed' ? 'status-placed' : 'status-preparing'}`}
                >
                  {order.status === 'Order Placed' ? '✅' : '👨‍🍳'} {order.status}
                </span>
              </div>
            </div>

            {/* Order Items */}
            <div className="order-card-body">
              <p style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                👤 {order.customerName} · 📱 {order.phone}
              </p>
              <p style={{ color: '#718096', fontSize: '0.85rem', marginBottom: '1rem' }}>
                📍 {order.address}
              </p>

              <div className="order-items-list">
                {order.items.map((item, idx) => (
                  <div className="order-item-row" key={idx}>
                    <span>
                      {item.name}
                      <span style={{ marginLeft: '0.4rem', color: '#a0aec0' }}>× {item.quantity}</span>
                    </span>
                    <span>₹{item.subtotal}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Footer */}
            <div className="order-card-footer">
              <span style={{ color: '#718096', fontSize: '0.9rem' }}>
                {order.items.length} item{order.items.length !== 1 ? 's' : ''}
              </span>
              <span className="order-total">Total: ₹{order.totalAmount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
