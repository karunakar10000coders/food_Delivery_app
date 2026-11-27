// =====================================================
// api.js — Axios instance with backend base URL
// =====================================================
import axios from 'axios';

// All API calls go through this base URL
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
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
