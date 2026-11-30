/** File: src/services/tripService.js — Public planning and authenticated trip/favourite API. */
import { apiRequest } from './api';
export const tripService = {
  generate: (preferences, signal) => apiRequest('/ai/plans', { method: 'POST', body: JSON.stringify(preferences), signal }),
  list: () => apiRequest('/trips'),
  save: (trip) => apiRequest('/trips', { method: 'POST', body: JSON.stringify(trip) }),
  remove: (id) => apiRequest(`/trips/${id}`, { method: 'DELETE' }),
  favourites: () => apiRequest('/trips/favourites/list'),
  addFavourite: (placeId) => apiRequest(`/trips/favourites/${placeId}`, { method: 'POST' }),
  removeFavourite: (placeId) => apiRequest(`/trips/favourites/${placeId}`, { method: 'DELETE' }),
};
