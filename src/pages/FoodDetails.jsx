// =====================================================
// FoodDetails.jsx — Full detail view for a single food item
// =====================================================
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getFoodById } from '../services/api';
import { useCart } from '../context/CartContext';

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useCart();

  const [food, setFood]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');
  const [added, setAdded]   = useState(false); // Show "Added!" feedback

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getFoodById(id);
        setFood(res.data.data);
      } catch {
        setError('Food item not found.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  // Check if this item is already in cart
  const inCart = cart.some(i => i.id === food?.id);

  const handleAddToCart = () => {
    addToCart(food);
    setAdded(true);
    // Reset feedback after 2 seconds
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="spinner-wrapper">
        <div className="spinner" />
      </div>
    );
  }

  if (error || !food) {
    return (
      <div className="container">
        <div className="error-msg">{error || 'Food not found.'}</div>
        <button className="btn btn-outline" onClick={() => navigate('/')}>← Back to Home</button>
      </div>
    );
  }

  return (
    <div className="food-details">
      {/* Back button */}
      <button
        className="btn btn-outline"
        style={{ marginBottom: '1.5rem' }}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="food-details-card">
        {/* Food Image */}
        <img
          src={food.image}
          alt={food.name}
          className="food-details-img"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop'; }}
        />

        {/* Food Info */}
        <div className="food-details-info">
          <span className="food-details-category">{food.category}</span>
          <h1 className="food-details-name">{food.name}</h1>

          {/* Meta (rating + prep time) */}
          <div className="food-details-meta">
            <span>⭐ {food.rating} rating</span>
            <span>⏱️ {food.prepTime}</span>
          </div>

          <p className="food-details-desc">{food.description}</p>

          <div className="food-details-price">₹{food.price}</div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              className={`btn ${added ? 'btn-success' : 'btn-primary'}`}
              onClick={handleAddToCart}
              style={{ flex: 1 }}
            >
              {added ? '✓ Added to Cart!' : '+ Add to Cart'}
            </button>

            {inCart && (
              <button className="btn btn-outline" onClick={() => navigate('/cart')}>
                🛒 View Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
