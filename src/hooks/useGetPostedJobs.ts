import { useCallback, useEffect, useState } from 'react';
import type { AppDispatch } from '../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { handleAppError } from '../utils/errorHandler';
import type { JobPostWithId } from '../types/jobs';
import { jobService } from '../services/JobService';
import type { JobFilters } from '../components/Filters';

const useGetPostedJobs = (filters?: JobFilters) => {
  const dispatch: AppDispatch = useDispatch();
  const [postedJobs, setPostedJobs] = useState<JobPostWithId[]>([]);

  const fetchPostedJobs = useCallback(async () => {
    try {
      dispatch(showLoading());

      const user = getUserFromLocalStorage();
      if (!user?.id) {
        dispatch(hideLoading());
        return;
      }

      const userId = user.isAdmin ? undefined : user.id;
      const response = await jobService.getAll(userId, filters);

      if (response.success && Array.isArray(response.data)) {
        setPostedJobs(response.data);
      }

      dispatch(hideLoading());
    } catch (error) {
      dispatch(hideLoading());
      handleAppError(error);
    }
  }, [dispatch, filters]);

  useEffect(() => {
    fetchPostedJobs();
  }, [fetchPostedJobs]);

  return { postedJobs, fetchPostedJobs, setPostedJobs };
};
export default useGetPostedJobs;
