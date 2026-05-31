import { Navigate } from 'react-router-dom';
import { useAuth } from '../services/hooks/useAuth';

interface RoleRouteProps {
  allowedRoles: Array<'Student' | 'Parent' | 'Tutor' | 'Admin'>;
  children: JSX.Element;
}

export function RoleRoute({ allowedRoles, children }: RoleRouteProps) {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role as any)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
