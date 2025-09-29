import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import type { JobPostWithId } from '../types/jobs';
import { ROUTES } from '../config/routes';

interface JobCardProps {
  job: JobPostWithId;
  showApplyButton?: boolean;
}

const JobCard: FC<JobCardProps> = ({ job, showApplyButton = false }) => {
  const navigate = useNavigate();

  return (
    <div className="job-card">
      <h3>{job.jobTitle}</h3>
      <div className="light-divider" />

      <div className="d-flex flex-column gap-1">
        <div className="d-flex justify-content-between mt-1">
          <span>Company</span>
          <span>{job.companyName}</span>
        </div>
        <div className="d-flex justify-content-between">
          <span>Location</span>
          <span>{job.location}</span>
        </div>
        <div className="d-flex justify-content-between">
          <span>Salary</span>
          <span>{job.salary}</span>
        </div>
        <div className="d-flex justify-content-between">
          <span>Posted On</span>
          <span>{job.postedOn}</span>
        </div>
        <div className="d-flex justify-content-between">
          <span>Last Date To Apply</span>
          <span>{job.lastDateToApply}</span>
        </div>
      </div>

      {showApplyButton && (
        <button
          className="primary-outlined-btn w-100 mt-2"
          onClick={() => navigate(ROUTES.jobDescription(job.id))}
        >
          Apply Now
        </button>
      )}
    </div>
  );
};

export default JobCard;
