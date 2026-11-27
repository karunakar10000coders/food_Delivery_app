// =====================================================
// Home.jsx — Landing page with search, filters, food list
// =====================================================
import { useState, useEffect, useCallback } from 'react';
import { getFoods } from '../services/api';
import FoodList from '../components/FoodList';

// Available category filters
const CATEGORIES = ['All', 'Pizza', 'Burger', 'Biryani', 'Desserts'];

export default function Home() {
  const [foods, setFoods]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('All');
  const [inputValue, setInputValue] = useState(''); // raw search input (before debounce)

  // Fetch foods from backend whenever search/category changes
  const fetchFoods = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (category !== 'All') params.category = category;
      if (search.trim()) params.search = search.trim();

      const res = await getFoods(params);
      setFoods(res.data.data);
    } catch (err) {
      setError('Could not load food items. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    fetchFoods();
  }, [fetchFoods]);

  // Simple debounce: update search state 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => setSearch(inputValue), 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  return (
    <>
      {/* Hero Banner */}
      <div className="hero">
        <h1>🍕 Hungry? We've got you.</h1>
        <p>Order fresh, delicious food from the comfort of your home.</p>

        {/* Search Bar */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for burgers, biryani, pizza..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          {inputValue && (
            <button
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#718096' }}
              onClick={() => { setInputValue(''); setSearch(''); }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className="filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'All'      && '🍽️ '}
            {cat === 'Pizza'    && '🍕 '}
            {cat === 'Burger'   && '🍔 '}
            {cat === 'Biryani'  && '🍛 '}
            {cat === 'Desserts' && '🍰 '}
            {cat}
          </button>
        ))}
      </div>

      {/* Food List */}
      <div className="container">
        {error && <div className="error-msg">⚠️ {error}</div>}

        <h2 className="section-title">
          {category === 'All' ? 'All ' : `${category} `}
          <span>Items</span>
          {search && ` matching "${search}"`}
          {!loading && ` (${foods.length})`}
        </h2>

        <FoodList foods={foods} loading={loading} />
      </div>
    </>
  );
}
