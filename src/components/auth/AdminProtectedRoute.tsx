import { Navigate } from 'react-router-dom';
import { useAdminAuth, UserRole } from '@/contexts/AdminAuthContext';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

const AdminProtectedRoute = ({ children, requiredRole = 'event_admin' }: AdminProtectedRouteProps) => {
  const { user, loading, hasRole } = useAdminAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/auth" replace />;
  }

  if (!hasRole(requiredRole)) {
    return <Navigate to="/admin/auth" replace />;
  }

  return <>{children}</>;
};

export default AdminProtectedRoute;