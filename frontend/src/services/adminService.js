/** Authenticated administrator API used only by the protected admin console. */
import { apiRequest } from './api';

export const adminService = {
  stats: () => apiRequest('/admin/stats'),
  users: () => apiRequest('/admin/users'),
  destinations: () => apiRequest('/admin/places'),
  createDestination: (values) => apiRequest('/admin/places', { method: 'POST', body: JSON.stringify(values) }),
  updateDestination: (id, values) => apiRequest(`/admin/places/${id}`, { method: 'PUT', body: JSON.stringify(values) }),
  deleteDestination: (id) => apiRequest(`/admin/places/${id}`, { method: 'DELETE' }),
  toggleRole: (id) => apiRequest(`/admin/users/${id}/role`, { method: 'PUT' }),
  deleteUser: (id) => apiRequest(`/admin/users/${id}`, { method: 'DELETE' }),
  health: () => apiRequest('/health'),
};
