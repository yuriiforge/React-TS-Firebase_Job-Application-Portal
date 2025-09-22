import { useEffect, useState } from 'react';
import { type JobPostWithId } from '../types/jobs';
import { handleAppError } from '../utils/errorHandler';
import { getJob } from '../api/jobs';

const useGetJob = (jobId: string) => {
  const [jobData, setJobData] = useState<JobPostWithId | null>(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await getJob(jobId);

        if (response.success && response.data) {
          setJobData(response.data);
        }
      } catch (error) {
        handleAppError(error);
      }
    };

    fetchJob();
  }, [jobId]);

  return { jobData };
};

export default useGetJob;
