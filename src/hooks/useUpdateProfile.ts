import { useDispatch } from 'react-redux';
import type { UpdateProfileFormData } from '../types/profile';
import type { AppDispatch } from '../redux/store';
import { useCallback } from 'react';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import toast from 'react-hot-toast';
import { handleAppError } from '../utils/errorHandler';
import { userService } from '../services/UserService';

export const useUpdateProfile = () => {
  const dispatch: AppDispatch = useDispatch();

  const updateProfile = useCallback(
    async (values: UpdateProfileFormData) => {
      try {
        dispatch(showLoading());
        const response = await userService.updateProfile(values);
        dispatch(hideLoading());

        if (response.success) {
          toast.success(response.message);
        } else {
          toast.error(response.message);
        }
      } catch (error: unknown) {
        dispatch(hideLoading());
        handleAppError(error);
      }
    },
    [dispatch]
  );

  return { updateProfile };
};
