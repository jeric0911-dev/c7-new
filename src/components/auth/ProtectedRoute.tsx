
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Development mode - bypass authentication
  const isDevelopment = true;

  useEffect(() => {
    if (!isDevelopment && !loading && !user) {
      navigate('/login');
    }
    // In development, redirect away from login/signup pages to main app
    if (isDevelopment && (window.location.pathname === '/login' || window.location.pathname === '/signup')) {
      navigate('/');
    }
  }, [user, loading, navigate, isDevelopment]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center">
        <div className="text-purple-400">Loading...</div>
      </div>
    );
  }

  // In development mode, always allow access even without a user
  if (isDevelopment) {
    return <>{children}</>;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
