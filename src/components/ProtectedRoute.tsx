import { type PropsWithChildren } from 'react';
import { LocalStorageNames } from '../enums/local-storage';
import { ROUTES } from '../routes';
import { redirect } from 'react-router-dom';

const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const userString = localStorage.getItem(LocalStorageNames.User);
  const user = userString ? JSON.parse(userString) : null;

  if (user) {
    return children;
  }

  redirect(ROUTES.login);
};

export default ProtectedRoute;
