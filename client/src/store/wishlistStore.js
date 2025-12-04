import { create } from 'zustand';
import api from '../api/axios';

export const useWishlistStore = create((set, get) => ({
  wishlist: null,
  wishlistItems: [],
  isLoading: false,
  error: null,

  // Get wishlist with items
  getWishlist: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/wishlist');
      const wishlistData = response.data.data;
      const items = wishlistData.items || [];
      set({ 
        wishlist: wishlistData,
        wishlistItems: items,
        isLoading: false 
      });
      return wishlistData;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch wishlist';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Add to wishlist
  addToWishlist: async (product_id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/wishlist/add', { product_id });
      const newItem = response.data.data;
      set((state) => ({
        wishlistItems: [...state.wishlistItems, newItem],
        isLoading: false,
      }));
      // Refresh full wishlist to keep everything in sync
      try {
        await get().getWishlist();
      } catch (e) {
        // ignore refresh error
      }
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to add to wishlist';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Remove from wishlist
  removeFromWishlist: async (product_id) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/wishlist/remove/${product_id}`);
      set((state) => ({
        wishlistItems: state.wishlistItems.filter((item) => item.product_id !== product_id),
        isLoading: false,
      }));
      // Refresh full wishlist to keep everything in sync
      try {
        await get().getWishlist();
      } catch (e) {
        // ignore refresh error
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to remove from wishlist';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Check if product is in wishlist
  isInWishlist: async (product_id) => {
    try {
      const response = await api.get(`/wishlist/check/${product_id}`);
      return response.data.isInWishlist;
    } catch (error) {
      return false;
    }
  },

  
  // Clear error
  clearError: () => set({ error: null }),
}));
