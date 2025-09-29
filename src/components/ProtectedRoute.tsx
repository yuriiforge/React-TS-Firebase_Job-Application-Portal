import type { PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';

const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const user = getUserFromLocalStorage();

  if (!user) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
