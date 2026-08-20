import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const axiosClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Attach Authorization header if token exists in localStorage
axiosClient.interceptors.request.use((config) => {
  try {
    const rawAuth = localStorage.getItem('transito_auth');
    if (rawAuth) {
      const parsed = JSON.parse(rawAuth);
      if (parsed?.token) {
        config.headers.Authorization = `Bearer ${parsed.token}`;
      }
    }
  } catch {
    // Ignore JSON parse errors
  }
  return config;
});

export default axiosClient;
