import { create } from 'zustand';
import api from '../services/api';

export const useAuthStore = create((set) => ({
  user: null,
  profile: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      set({ token: res.data.token, user: res.data.user, isAuthenticated: true });
      
      // Fetch profile
      await useAuthStore.getState().loadUser();
      return true;
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
      return false;
    }
  },

  register: async (username, email, password) => {
    set({ isLoading: true });
    try {
      const res = await api.post('/auth/register', { username, email, password });
      localStorage.setItem('token', res.data.token);
      set({ token: res.data.token, user: res.data.user, isAuthenticated: true });
      
      await useAuthStore.getState().loadUser();
      return true;
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
      return false;
    }
  },

  loadUser: async () => {
    try {
      const res = await api.get('/auth/me');
      set({ user: res.data.user, profile: res.data.profile, isAuthenticated: true, isLoading: false });
    } catch (error) {
      localStorage.removeItem('token');
      set({ user: null, profile: null, token: null, isAuthenticated: false, isLoading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, profile: null, token: null, isAuthenticated: false });
  }
}));
