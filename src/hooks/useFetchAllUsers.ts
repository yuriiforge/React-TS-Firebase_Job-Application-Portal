import { useEffect, useState } from 'react';
import type { User } from '../types/auth';
import { handleAppError } from '../utils/errorHandler';
import { userService } from '../services/UserService';

const useFetchAllUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await userService.getAll();

        if (response.success && response.data) {
          setUsers(response.data);
        }
      } catch (error) {
        handleAppError(error);
      }
    };

    fetchUsers();
  }, []);

  return { users };
};

export default useFetchAllUsers;
