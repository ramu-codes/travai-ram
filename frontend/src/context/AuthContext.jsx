/**
 * File: src/context/AuthContext.jsx
 * Purpose: Owns the current account/session and exposes login/register/logout actions.
 * Used by: Navigation, protected routes, auth pages and private feature prompts.
 * Security: The token is cleared when the API rejects session restoration.
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('travai-user')); } catch { return null; }
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('travai-token');
    if (!token) { setReady(true); return; }
    authService.profile()
      .then(({ user: currentUser }) => {
        setUser(currentUser);
        localStorage.setItem('travai-user', JSON.stringify(currentUser));
      })
      .catch(() => {
        localStorage.removeItem('travai-token');
        localStorage.removeItem('travai-user');
        setUser(null);
      })
      .finally(() => setReady(true));
  }, []);

  function acceptSession(payload) {
    localStorage.setItem('travai-token', payload.token);
    localStorage.setItem('travai-user', JSON.stringify(payload.user));
    setUser(payload.user);
    return payload.user;
  }

  const value = useMemo(() => ({
    user,
    ready,
    login: async (values) => acceptSession(await authService.login(values)),
    register: async (values) => acceptSession(await authService.register(values)),
    logout() {
      localStorage.removeItem('travai-token');
      localStorage.removeItem('travai-user');
      setUser(null);
    },
    async updateProfile(values) {
      const payload = await authService.updateProfile(values);
      setUser(payload.user);
      localStorage.setItem('travai-user', JSON.stringify(payload.user));
      return payload.user;
    },
  }), [user, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
