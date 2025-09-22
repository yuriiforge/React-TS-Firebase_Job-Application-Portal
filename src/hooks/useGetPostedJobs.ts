import { useCallback, useEffect, useState } from 'react';
import type { AppDispatch } from '../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { getJobs } from '../api/jobs';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { handleAppError } from '../utils/errorHandler';
import type { JobPostWithId } from '../types/jobs';

const useGetPostedJobs = () => {
  const dispatch: AppDispatch = useDispatch();
  const [postedJobs, setPostedJobs] = useState<JobPostWithId[]>([]);

  const fetchPostedJobs = useCallback(async () => {
    try {
      dispatch(showLoading());

      const user = getUserFromLocalStorage();
      const userId = user.isAdmin ? undefined : user.id;
      const response = await getJobs(userId);

      console.log(response);

      if (response.success && response.data) {
        setPostedJobs(response.data);
      }

      dispatch(hideLoading());
    } catch (error) {
      dispatch(hideLoading());
      handleAppError(error);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchPostedJobs();
  }, [fetchPostedJobs]);

  return { postedJobs, fetchPostedJobs };
};

export default useGetPostedJobs;
