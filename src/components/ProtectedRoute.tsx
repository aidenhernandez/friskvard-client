import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();

  if (loading) {
    return <div className="flex justify-center items-center h-64">Laddar...</div>;
  }

  if (!session?.authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}