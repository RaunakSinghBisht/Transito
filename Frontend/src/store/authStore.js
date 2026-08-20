import { create } from 'zustand';
import { authAPI } from '../services/api';
import socketService from '../services/socket';

const STORAGE_KEY = 'transito_auth';

// Load stored auth if exists
const loadStoredAuth = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        user: parsed.user || null,
        token: parsed.token || null,
        isAuthenticated: !!parsed.token,
      };
    }
  } catch {
    // Ignore parse error
  }
  return { user: null, token: null, isAuthenticated: false };
};

const initial = loadStoredAuth();

export const useAuthStore = create((set) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: initial.isAuthenticated,
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const data = await authAPI.login(credentials);
      const user = data.user;
      const token = data.token;

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
      set({ user, token, isAuthenticated: true, loading: false });

      // Connect socket with token
      socketService.connectSocket(token);
      return { success: true, user };
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed. Please check your credentials.';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  register: async (formData) => {
    set({ loading: true, error: null });
    try {
      const data = await authAPI.register(formData);
      const user = data.user;
      const token = data.token;

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
      set({ user, token, isAuthenticated: true, loading: false });

      socketService.connectSocket(token);
      return { success: true, user };
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed. Try again.';
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  logout: async () => {
    try {
      await authAPI.logout();
    } catch {
      // ignore
    }
    localStorage.removeItem(STORAGE_KEY);
    socketService.disconnectSocket();
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
