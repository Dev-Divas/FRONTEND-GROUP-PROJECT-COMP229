import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const TOKEN_KEY = 'refetch_token';
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const apiFetch = async (path, options = {}) => {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  };


  const loadProfile = async (tkn) => {
    const data = await fetch(`${BASE}/auth/profile`, {
      headers: { Authorization: `Bearer ${tkn}` },
    }).then(async (r) => {
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.message || 'Unauthorized');
      return d;
    });
    setUser(data);
    return data;
  };

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    loadProfile(token)
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async (email, password) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const t = data.token || data.accessToken;
    if (!t) throw new Error('No token returned');
    localStorage.setItem(TOKEN_KEY, t);
    setToken(t);
    await loadProfile(t);
    return data;
  };

  const register = async (username, email, password) => {
    await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
    await login(email, password);
  };

  const logout = () => {
    localStorage.removeItem('refetch_token');
    setToken(null);
    setUser(null);
    window.location.href = '/';
  };

  const updateProfile = async (payload) => {
    await apiFetch('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    await loadProfile(token);
  };

  const value = {
    token, user, loading,
    login, register, logout, updateProfile, apiFetch,
    isAuthenticated: !!token,
    isSeller: user?.role === 'seller',
    isAdmin: user?.role === 'admin',
    canManageProducts: user?.role === 'seller' || user?.role === 'admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);