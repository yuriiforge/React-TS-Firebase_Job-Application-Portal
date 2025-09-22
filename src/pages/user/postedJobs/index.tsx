import { Link, useNavigate } from 'react-router-dom';
import PageTitle from '../../../components/PageTitle';
import { ROUTES } from '../../../routes';
import useGetPostedJobs from '../../../hooks/useGetPostedJobs';
import { Table } from 'antd';
import type { JobPostWithId } from '../../../types/jobs';
import useDeleteJob from '../../../hooks/useDeleteJob';
import { useState } from 'react';
import type { ApplicationWithUser } from '../../../types/application';
import { applicationService } from '../../../services/ApplicationService';
import AppliedCandidates from './AppliedCandidates';

const PostedJobsPage = () => {
  const { postedJobs, fetchPostedJobs } = useGetPostedJobs();
  const { deleteJobById } = useDeleteJob();
  const navigate = useNavigate();

  const [showAppliedCandidates, setShowAppliedCandidates] = useState(false);
  const [appliedCandidates, setAppliedCandidates] = useState<
    ApplicationWithUser[]
  >([]);
  const [currentJobId, setCurrentJobId] = useState<string | null>(null);

  const handleDelete = async (jobId: string) => {
    const res = await deleteJobById(jobId);
    if (res.success) {
      fetchPostedJobs();
    }
  };

  const handleShowCandidates = async (jobId: string) => {
    try {
      const response = await applicationService.getApplicationsByJobId(jobId);
      console.log(response);
      if (response.success && response.data) {
        setAppliedCandidates(response.data);
        setCurrentJobId(jobId);
        setShowAppliedCandidates(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'jobTitle',
    },

    {
      title: 'Company',
      dataIndex: 'companyName',
    },

    {
      title: 'Posted On',
      dataIndex: 'postedOn',
    },
    {
      title: 'Last Date to Apply',
      dataIndex: 'lastDateToApply',
    },
    {
      title: 'Status',
      dataIndex: 'status',
    },
    {
      title: 'Actions',
      dataIndex: 'action',
      render: (_: unknown, record: JobPostWithId) => (
        <div className="d-flex gap-2 justify-items-center align-items-center">
          <span
            onClick={() => handleShowCandidates(record.id)}
            className="underlined"
          >
            candidates
          </span>
          <i
            className="ri-pencil-line"
            onClick={() => navigate(ROUTES.jobsEdit(record.id))}
          />
          <i
            className="ri-delete-bin-line"
            onClick={() => handleDelete(record.id)}
          />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between">
        <PageTitle title="Posted Jobs" />
        <button className="primary-outlined-btn">
          <Link to={ROUTES.postedJobsNew}>New Job</Link>
        </button>
      </div>

      <Table key="id" columns={columns} dataSource={postedJobs} />

      {showAppliedCandidates && (
        <AppliedCandidates
          showAppliedCandidates={showAppliedCandidates}
          setShowAppliedCandidates={setShowAppliedCandidates}
          appliedCandidates={appliedCandidates}
          reloadData={() => currentJobId && handleShowCandidates(currentJobId)}
        />
      )}
    </div>
  );
};

export default PostedJobsPage;
