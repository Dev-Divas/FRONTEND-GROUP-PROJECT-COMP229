import { useAuth } from './AuthContext';

export default function ProtectedRoute({ children, sellerOnly = false }) {
  const { token, loading, canManageProducts } = useAuth();

  if (loading) return null;                               

  if (!token) {
    window.location.href = '/login';
    return null;
  }

  if (sellerOnly && !canManageProducts) {
    window.location.href = '/';
    return null;
  }

  return <>{children}</>;
}