import { LocalStorageNames } from '../enums/local-storage';
import type { User } from '../types/auth';

export const getUserFromLocalStorage = () => {
  const userString = localStorage.getItem(LocalStorageNames.User);
  const user: User = userString ? JSON.parse(userString) : null;

  return user;
};
