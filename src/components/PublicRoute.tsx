import type { PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../routes';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';

const PublicRoute = ({ children }: PropsWithChildren) => {
  const user = getUserFromLocalStorage();

  if (user) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return <>{children}</>;
};

export default PublicRoute;
