/**
 * File: src/services/api.js
 * Purpose: Centralizes JSON requests, bearer authentication and API errors.
 * Used by: Authentication, destination, planner and trip services.
 * Security: Only the session token is attached; secrets remain on the backend.
 */
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('travai-token');
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : null;
  if (!response.ok) throw new ApiError(payload?.message || 'The request could not be completed.', response.status, payload?.details);
  return response.status === 204 ? null : payload;
}
