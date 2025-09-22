import { useDispatch } from 'react-redux';
import { message } from 'antd';
import { showLoading, hideLoading } from '../redux/slices/alertSlice';
import { applicationService } from '../services/ApplicationService';
import type {
  ApplicationWithUser,
  ApplicationStatus,
} from '../types/application';
import { handleAppError } from '../utils/errorHandler';

export const useChangeApplicationStatus = (
  reloadData: (jobId: string) => void
) => {
  const dispatch = useDispatch();

  const changeStatus = async (
    application: ApplicationWithUser,
    status: ApplicationStatus
  ) => {
    try {
      console.log(application);
      dispatch(showLoading());
      const response = await applicationService.changeStatus({
        id: application.id,
        status,
        userId: application.userId,
        jobTitle: application.jobTitle,
        company: application.company,
      });

      dispatch(hideLoading());

      if (response.success) {
        message.success(response.message);
        reloadData(application.jobId);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      handleAppError(error);
      dispatch(hideLoading());
    }
  };

  return { changeStatus };
};
