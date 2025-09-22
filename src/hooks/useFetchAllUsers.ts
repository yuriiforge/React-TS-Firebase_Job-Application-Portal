import { useEffect, useState } from 'react';
import type { User } from '../types/auth';
import { handleAppError } from '../utils/errorHandler';
import { getAllUsers } from '../api/users';

const useFetchAllUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getAllUsers();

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
