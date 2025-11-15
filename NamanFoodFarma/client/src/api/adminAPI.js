import api from './axios';

export const adminAPI = {
  getPendingProducts: (params) => api.get('/admin/products/pending', { params }),
  approveProduct: (id) => api.put(`/admin/products/${id}/approve`),
  rejectProduct: (id, data) => api.delete(`/admin/products/${id}/reject`, { data }),
  getAllUsers: (params) => api.get('/admin/users', { params }),
  deactivateUser: (id) => api.put(`/admin/users/${id}/deactivate`),
  activateUser: (id) => api.put(`/admin/users/${id}/activate`),
  getDashboardStats: () => api.get('/admin/stats'),
};

export default adminAPI;
