import { useCallback, useEffect, useState } from 'react';
import type { AppDispatch } from '../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { handleAppError } from '../utils/errorHandler';
import type { ApplicationWithId } from '../types/application';
import { applicationService } from '../services/ApplicationService';

const useGetAppliedJobs = () => {
  const dispatch: AppDispatch = useDispatch();
  const [appliedJobs, setAppliedJobs] = useState<ApplicationWithId[]>([]);

  const fetchAppliedJobs = useCallback(async () => {
    try {
      dispatch(showLoading());

      const user = getUserFromLocalStorage();
      const response = await applicationService.getApplicationsByJobId(user.id);

      if (response.success && response.data) {
        setAppliedJobs(response.data);
      }

      dispatch(hideLoading());
    } catch (error) {
      dispatch(hideLoading());
      handleAppError(error);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchAppliedJobs();
  }, [fetchAppliedJobs]);

  return { appliedJobs, fetchAppliedJobs };
};

export default useGetAppliedJobs;
