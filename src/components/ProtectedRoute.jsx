import { useContext } from 'react';
import { useAuth } from './AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { token, user, loading } = useAuth(); 

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  if (!token) {
    window.location.href = '/login';
    return null;
  }

  if (adminOnly && user?.role !== 'admin') {
    window.location.href = '/';
    return null;
  }

  return <>{children}</>;
}