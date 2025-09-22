import { useEffect, useState } from 'react';
import { handleAppError } from '../utils/errorHandler';
import { type UserData } from '../types/profile';
import toast from 'react-hot-toast';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { userService } from '../services/UserService';

const useUserData = () => {
  const user = getUserFromLocalStorage();
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await userService.getProfile(user.id);

        if (response.success) {
          setUserData(response.data);
        } else {
          toast.error(response.message);
        }
      } catch (error: unknown) {
        handleAppError(error);
      }
    };

    fetchUserData();
  }, [user.id]);

  return { userData };
};

export default useUserData;
