import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  selectedOrder: null,
  loading: false,
  error: null,
  total: 0,
  pages: 0,
  currentPage: 1,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setOrders: (state, action) => {
      state.orders = action.payload.orders || [];
      state.total = action.payload.total || 0;
      state.pages = action.payload.pages || 0;
      state.currentPage = action.payload.currentPage || 1;
      state.error = null;
    },
    setSelectedOrder: (state, action) => {
      state.selectedOrder = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, setOrders, setSelectedOrder, clearError } = orderSlice.actions;
export default orderSlice.reducer;
