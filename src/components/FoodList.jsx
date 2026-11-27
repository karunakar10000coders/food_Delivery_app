// =====================================================
// FoodList.jsx — Renders the grid of food cards
// =====================================================
import FoodCard from './FoodCard';

export default function FoodList({ foods, loading }) {
  if (loading) {
    return (
      <div className="spinner-wrapper">
        <div className="spinner" />
      </div>
    );
  }

  if (!foods || foods.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔍</div>
        <h3>No food items found</h3>
        <p>Try a different category or search term.</p>
      </div>
    );
  }

  return (
    <div className="food-grid">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} />
      ))}
    </div>
  );
}
