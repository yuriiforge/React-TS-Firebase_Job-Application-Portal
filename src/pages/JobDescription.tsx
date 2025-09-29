import { Col, Row, message } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

import PageTitle from '../components/PageTitle';
import JobCard from '../components/JobCard';
import useGetJob from '../hooks/useGetJob';
import { handleAppError } from '../utils/errorHandler';
import { applicationService } from '../services/ApplicationService';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { ROUTES } from '../config/routes';
import type { ApplicationWithId } from '../types/application';

const JobDescriptionPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { jobData } = useGetJob(id!);
  const [showApplyButton, setShowApplyButton] = useState<boolean>(true);
  const [alreadyApplied, setAlreadyApplied] = useState<boolean>(false);

  const user = getUserFromLocalStorage();

  useEffect(() => {
    const checkApplications = async () => {
      if (!jobData) return;

      if (jobData.postedByUserId === user.id) {
        setShowApplyButton(false);
      }

      try {
        const response = await applicationService.getApplicationsByJobId(
          jobData.id
        );

        if (
          response.success &&
          response.data?.some((a: ApplicationWithId) => a.userId === user.id)
        ) {
          setShowApplyButton(false);
          setAlreadyApplied(true);
        }
      } catch (error) {
        handleAppError(error);
      }
    };

    checkApplications();
  }, [jobData, user.id]);

  const applyNow = async () => {
    if (!jobData) return;

    try {
      const response = await applicationService.applyJob({
        job: jobData,
        user,
      });
      if (response.success) {
        message.success(response.message);
        navigate(ROUTES.base);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      handleAppError(error);
    }
  };

  if (!jobData) return null;

  return (
    <div>
      <PageTitle title={jobData.jobTitle} />
      <Row>
        <Col span={18}>
          <JobCard job={jobData} />

          {alreadyApplied && (
            <div className="already-applied">
              You have already applied for this job. Check your application
              status.
            </div>
          )}

          <div className="d-flex gap-2 mt-3 justify-content-end">
            <button
              className="primary-outlined-btn"
              onClick={() => navigate('/')}
            >
              CANCEL
            </button>
            {showApplyButton && (
              <button className="primary-contained-btn" onClick={applyNow}>
                APPLY NOW
              </button>
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default JobDescriptionPage;
