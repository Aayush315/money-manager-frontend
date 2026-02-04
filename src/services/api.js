import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mmb-3l8q.onrender.com/api', // Proxied to backend
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = (user) => api.post('/auth/register', user);
export const login = (credentials) => api.post('/auth/login', credentials);

// Transactions
export const addTransaction = (data) => api.post('/transactions', data);
export const editTransaction = (id, data) => api.put(`/transactions/${id}`, data);
export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);
export const getTransactions = (params) => api.get('/transactions', { params });
export const getSummary = () => api.get('/transactions/summary');
export const getDashboardData = (view) => api.get('/transactions/dashboard', { params: { view } });

// Accounts
export const addAccount = (data) => api.post('/accounts', data);
export const getAccounts = () => api.get('/accounts');
export const transferFunds = (data) => api.post('/accounts/transfer', data);

// Categories
export const getCategories = (division) => api.get('/categories', { params: { division } });