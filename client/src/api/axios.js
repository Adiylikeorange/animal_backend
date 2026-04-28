import axios from 'axios';

/**
 * Pre-configured Axios instance for API calls.
 * - Base URL points to the Express backend
 * - Automatically attaches JWT token from localStorage
 */
const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach auth token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('animaldex_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear stale token on 401
      localStorage.removeItem('animaldex_token');
      localStorage.removeItem('animaldex_user');
    }
    return Promise.reject(error);
  }
);

export default API;
