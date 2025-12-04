import { create } from 'zustand';
import api from '../api/axios';

export const useCartStore = create((set) => ({
  cart: null,
  cartItems: [],
  isLoading: false,
  error: null,

  // Get cart
  getCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/cart');
      set({ cart: response.data.data.cart, cartItems: response.data.data.items, isLoading: false });
      console.log(response.data.data.items);
      return response.data.data.items;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch cart';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Get or create cart
  getOrCreateCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/cart/create');
      set({ cart: response.data.data.cart, cartItems: response.data.data.items, isLoading: false });
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to get/create cart';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Add to cart
  addToCart: async (product_id, quantity) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/cart/add', { product_id, quantity });
      set({ cartItems: response.data.data.items, isLoading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to add to cart';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Remove from cart
  removeFromCart: async (product_id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.delete(`/cart/remove/${product_id}`);
      set({ cartItems: response.data.data.items, isLoading: false });
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to remove from cart';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Update cart item
  updateCartItem: async (product_id, quantity) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.put(`/cart/update/${product_id}`, { quantity });
      set({ cartItems: response.data.data.items, isLoading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update cart item';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },


  // Clear error
  clearError: () => set({ error: null }),
}));
