// =====================================================
// api.js — Axios instance with backend base URL
// Uses VITE_API_URL env variable in production,
// falls back to localhost:3001 in development.
// =====================================================
import axios from 'axios';

// Set VITE_API_URL in Vercel environment variables to point
// to your deployed backend (e.g. https://your-backend.onrender.com/api)
const baseURL = import.meta.env.VITE_API_URL || 'https://food-d-backend-cprn.onrender.com/api';

const api = axios.create({
  baseURL,
  timeout: 8000,
});

// ---- Food API calls ----
export const getFoods = (params) => api.get('/foods', { params }); // supports { category, search }
export const getFoodById = (id) => api.get(`/foods/${id}`);

// ---- Order API calls ----
export const placeOrder = (orderData) => api.post('/orders', orderData);
export const getOrders = () => api.get('/orders');
export const getOrderById = (id) => api.get(`/orders/${id}`);

export default api;
