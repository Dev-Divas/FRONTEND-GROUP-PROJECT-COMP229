import { useEffect } from 'react';
import { useAuth } from '../components/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { token, user, loading } = useAuth();

  if (loading) return null;                                   // 不塞任何 loading UI，视觉零侵入

  if (!token) {
    window.location.href = '/login';                          // ← 原生跳转，不用 Navigate
    return null;
  }
  if (adminOnly && user?.role !== 'admin' && user?.role !== 'seller') {
    window.location.href = '/';
    return null;
  }
  return children;
}

export function Redirect({ to }) {
  useEffect(() => { window.location.replace(to); }, [to]);
  return null;
}