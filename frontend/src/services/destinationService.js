/** File: src/services/destinationService.js — Public destination list/detail API. */
import { apiRequest } from './api';
export const destinationService = {
  list(filters = {}, signal) {
    const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value !== '' && value !== undefined));
    return apiRequest(`/places?${query}`, { signal });
  },
  get: (slug, signal) => apiRequest(`/places/${encodeURIComponent(slug)}`, { signal }),
};
