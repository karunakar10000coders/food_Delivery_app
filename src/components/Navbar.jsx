// =====================================================
// Navbar.jsx — Top navigation bar
// =====================================================
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <NavLink to="/" className="navbar-brand">
          🍔 Foodie<span>Express</span>
        </NavLink>

        {/* Navigation Links */}
        <ul className="navbar-links">
          <li>
            <NavLink to="/" end>
              🏠 <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart">
              🛒 <span>Cart</span>
              {/* Show badge when cart has items */}
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink to="/orders">
              📋 <span>Orders</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
