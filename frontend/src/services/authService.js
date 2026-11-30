/** File: src/services/authService.js — Authentication API used by AuthContext and auth pages. */
import { apiRequest } from './api';
export const authService = {
  register: (values) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(values) }),
  login: (values) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(values) }),
  profile: () => apiRequest('/auth/profile'),
  updateProfile: (values) => apiRequest('/auth/profile', { method: 'PUT', body: JSON.stringify(values) }),
  updateSettings: (values) => apiRequest('/auth/settings', { method: 'PUT', body: JSON.stringify(values) }),
};
