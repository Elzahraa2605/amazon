import { create } from 'zustand';
import api from '../api/axios';

export const useProductStore = create((set) => ({
  products: [],
  currentProduct: null,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,

  // Fetch all products
  fetchProducts: async (page = 1, limit = 10, search = '') => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/products', {
        params: { page, limit, search },
      });
      set({
        products: response.data.data,
        total: response.data.total,
        page: response.data.page,
        limit,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch products';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },
  


  // Fetch products by category
  fetchProductsByCategory: async (catId, page = 1, limit = 10) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products/category/${catId}`, {
        params: { page, limit },
      });
      set({
        products: response.data.data,
        total: response.data.total,
        page: response.data.page,
        limit,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch products';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Fetch products by subcategory slug (uses ?subcategory=slug)
  
  // Alternative: Fetch products by subcategory slug using dedicated endpoint
  fetchProductsBySubcategoryEndpoint: async (subcategorySlug, page = 1, limit = 10) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products/subcategory/${subcategorySlug}`, {
        params: { page, limit },
      });
      set({
        products: response.data.data,
        total: response.data.total,
        page: response.data.page,
        limit,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch products';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },
  // Fetch products by sub-subcategory slug (uses ?subsub=slug)
  fetchProductsBySubSubcategory: async (subsubSlug, page = 1, limit = 10) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products`, {
        params: { page, limit, subsub: subsubSlug },
      });
      set({
        products: response.data.data,
        total: response.data.total,
        page: response.data.page,
        limit,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch products';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Fetch products by category slug (uses ?category=slug)
  fetchProductsByCategorySlug: async (categorySlug, page = 1, limit = 10) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products`, {
        params: { page, limit, category: categorySlug },
      });
      set({
        products: response.data.data,
        total: response.data.total,
        page: response.data.page,
        limit,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch products';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },


  // Get product by ID
  getProductById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products/id/${id}`);
      set({ currentProduct: response.data.data, isLoading: false });
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch product';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Get product by slug
  getProductBySlug: async (slug) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/products/slug/${slug}`);
      set({ currentProduct: response.data.data, isLoading: false });
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch product';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Create product (Admin)
  createProduct: async (productData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/products', productData);
      set((state) => ({
        products: [...state.products, response.data.data],
        isLoading: false,
      }));
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create product';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Update product (Admin)
  updateProduct: async (id, productData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.put(`/products/${id}`, productData);
      set((state) => ({
        products: state.products.map((p) => (p.product_id === id ? response.data.data : p)),
        currentProduct:
          state.currentProduct?.product_id === id ? response.data.data : state.currentProduct,
        isLoading: false,
      }));
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update product';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Delete product (Admin)
  deleteProduct: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.delete(`/products/${id}`);
      set((state) => ({
        products: state.products.filter((p) => p.product_id !== id),
        currentProduct: state.currentProduct?.product_id === id ? null : state.currentProduct,
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete product';
      set({ isLoading: false, error: errorMessage });
      throw error;
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));
