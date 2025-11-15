import api from './axios';

export const userAPI = {
  getUserById: (id) => api.get(`/users/${id}`),
  updateProfile: (id, data) => api.put(`/users/${id}`, data),
  getFarmerDashboard: () => api.get('/users/farmer/dashboard'),
};

export default userAPI;