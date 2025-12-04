import { create } from 'zustand';
import api from '../api/axios';

export const useCategoryStore = create((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/categories');
      const data = response.data.data || [];
      console.log('Fetched categories:', data);
      set({ categories: data, isLoading: false });
      return data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch categories';
      set({ isLoading: false, error: message });
      throw error;
    }
  },
    
  clearError: () => set({ error: null })
}));
