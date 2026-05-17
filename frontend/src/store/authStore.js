import { create } from 'zustand';
import { authApi } from '../services/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  initialize: async () => {
    const token = document.cookie.includes('accessToken');
    if (token) {
      set({ isAuthenticated: true });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await authApi.login(email, password);
      if (response.data.success) {
        set({ isAuthenticated: true, isLoading: false });
        return { success: true };
      }
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.response?.data?.error || 'Login failed' };
    }
    set({ isLoading: false });
    return { success: false };
  },

  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      const response = await authApi.register(name, email, password);
      if (response.data.success) {
        set({ isAuthenticated: true, isLoading: false });
        return { success: true };
      }
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.response?.data?.error || 'Registration failed' };
    }
    set({ isLoading: false });
    return { success: false };
  },

  logout: async () => {
    await authApi.logout();
    set({ user: null, isAuthenticated: false });
  },
}));