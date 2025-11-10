import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

type Role = 'admin' | 'user';

interface ProtectedRouteProps {
  allowedRoles: Role[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // You can return a full-page loading spinner here
    return <div>Loading...</div>;
  }

  // Get the user's role
  const userRole: Role | null = user ? (user.is_admin ? 'admin' : 'user') : null;

  if (!userRole) {
    // User is not logged in
    // Redirect to signin, but save the location they were trying to go to
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  if (allowedRoles.includes(userRole)) {
    // User is logged in AND has the correct role
    return <Outlet />; // Render the child route (e.g., <AppLayout />)
  } else {
    // User is logged in but has the WRONG role (e.g., a user trying to access /admin)
    return <Navigate to="/" replace />; // Redirect to user homepage
  }
}