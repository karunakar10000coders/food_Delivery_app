// =====================================================
// CartContext.jsx — Global cart state using Context API
// =====================================================
import { createContext, useContext, useReducer } from 'react';

// --- Context ---
const CartContext = createContext();

// --- Reducer ---
function cartReducer(state, action) {
  switch (action.type) {

    // Add item or increase quantity if already in cart
    case 'ADD_ITEM': {
      const existing = state.find(i => i.id === action.payload.id);
      if (existing) {
        return state.map(i =>
          i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }

    // Increase item quantity by 1
    case 'INCREASE': {
      return state.map(i =>
        i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
      );
    }

    // Decrease item quantity; remove if quantity reaches 0
    case 'DECREASE': {
      return state
        .map(i => i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i)
        .filter(i => i.quantity > 0);
    }

    // Remove item completely from cart
    case 'REMOVE': {
      return state.filter(i => i.id !== action.payload);
    }

    // Clear the entire cart (after order placement)
    case 'CLEAR':
      return [];

    default:
      return state;
  }
}

// --- Provider ---
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  // Total number of items in cart (sum of quantities)
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  // Total price of cart
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const addToCart = (food) => dispatch({ type: 'ADD_ITEM', payload: food });
  const increase  = (id)  => dispatch({ type: 'INCREASE', payload: id });
  const decrease  = (id)  => dispatch({ type: 'DECREASE', payload: id });
  const remove    = (id)  => dispatch({ type: 'REMOVE',   payload: id });
  const clearCart = ()    => dispatch({ type: 'CLEAR' });

  return (
    <CartContext.Provider value={{ cart, totalItems, totalPrice, addToCart, increase, decrease, remove, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for easy consumption
export function useCart() {
  return useContext(CartContext);
}
