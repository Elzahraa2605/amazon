import { create } from 'zustand';
import api from '../api/axios';

export const useCouponStore = create((set) => ({
  appliedCoupon: null,
  discount: 0,
  isLoading: false,
  error: null,

  // Apply coupon
  applyCoupon: async (code) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/coupons/apply', { code });
      const discountPercent = response.data.data.discount_percent;
      set({
        appliedCoupon: response.data.data,
        discount: discountPercent,
        isLoading: false
      });
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to apply coupon';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Remove coupon
  removeCoupon: () => {
    set({
      appliedCoupon: null,
      discount: 0,
      error: null
    });
  },

  // Get active coupons
  getActiveCoupons: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/coupons/active');
      set({ isLoading: false });
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch coupons';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));
