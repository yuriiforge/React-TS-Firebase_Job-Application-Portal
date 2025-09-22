import { useEffect, useState } from 'react';
import type { AppDispatch } from '../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { getPostedJobsByUser } from '../api/jobs';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { handleAppError } from '../utils/errorHandler';
import type { JobPostWithId } from '../types/jobs';

const useGetPostedJobs = () => {
  const dispatch: AppDispatch = useDispatch();
  const [postedJobs, setPostedJobs] = useState<JobPostWithId[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        dispatch(showLoading());

        const user = getUserFromLocalStorage();

        const response = await getPostedJobsByUser(user.id);

        if (response.success && response.data) {
          setPostedJobs(response.data);
          dispatch(hideLoading());
        }
      } catch (error) {
        dispatch(hideLoading());
        handleAppError(error);
      }
    };

    getData();
  }, [dispatch]);

  return { postedJobs };
};

export default useGetPostedJobs;
