import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
  total: 0,
  pages: 0,
  currentPage: 1,
  filters: {
    category: '',
    search: '',
    page: 1,
    limit: 10,
  },
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setProducts: (state, action) => {
      state.products = action.payload.products || [];
      state.total = action.payload.total || 0;
      state.pages = action.payload.pages || 0;
      state.currentPage = action.payload.currentPage || 1;
      state.error = null;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, setProducts, setSelectedProduct, setFilters, clearError } =
  productSlice.actions;
export default productSlice.reducer;
