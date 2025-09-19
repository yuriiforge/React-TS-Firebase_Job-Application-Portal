import type { PropsWithChildren } from 'react';
import { LocalStorageNames } from '../enums/local-storage';
import { Navigate } from 'react-router-dom';
import { ROUTES } from '../routes';

const PublicRoute = ({ children }: PropsWithChildren) => {
  const userString = localStorage.getItem(LocalStorageNames.User);
  const user = userString ? JSON.parse(userString) : null;

  if (user) {
    return <Navigate to={ROUTES.home} replace />;
  }

  return <>{children}</>;
};

export default PublicRoute;
