// =====================================================
// FoodCard.jsx — Individual food card component
// =====================================================
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function FoodCard({ food }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Navigate to food details page on card click
  const handleCardClick = () => navigate(`/food/${food.id}`);

  // Add to cart without navigating away
  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent card click from firing
    addToCart(food);
  };

  return (
    <div className="food-card" onClick={handleCardClick}>
      {/* Image with category badge */}
      <div className="food-card-img-wrapper">
        <img
          src={food.image}
          alt={food.name}
          className="food-card-img"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'; }}
        />
        <span className="food-card-category">{food.category}</span>
      </div>

      {/* Card body */}
      <div className="food-card-body">
        <h3 className="food-card-name">{food.name}</h3>
        <p className="food-card-desc">{food.description}</p>

        <div className="food-card-footer">
          <span className="food-card-price">₹{food.price}</span>
          <span className="food-card-rating">⭐ {food.rating}</span>
        </div>

        {/* Add to Cart button */}
        <button
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '0.75rem' }}
          onClick={handleAddToCart}
        >
          + Add to Cart
        </button>
      </div>
    </div>
  );
}
