import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../redux/store';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { handleAppError } from '../utils/errorHandler';
import { deleteJob } from '../api/jobs';
import { useState } from 'react';

const useDeleteJob = () => {
  const dispatch: AppDispatch = useDispatch();
  const [isJobDeleted, setIsJobDeleted] = useState(false);

  const deleteJobById = async (jobId: string) => {
    try {
      dispatch(showLoading());
      const response = await deleteJob(jobId);

      if (response.success) {
        setIsJobDeleted(true);
      }

      dispatch(hideLoading());
      return response;
    } catch (error) {
      dispatch(hideLoading());
      handleAppError(error);
      return { success: false };
    }
  };

  return { isJobDeleted, deleteJobById };
};

export default useDeleteJob;
