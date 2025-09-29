import { Table } from 'antd';
import { Link } from 'react-router-dom';
import PageTitle from '../../components/PageTitle';
import useDeleteJob from '../../hooks/useDeleteJob';
import useGetPostedJobs from '../../hooks/useGetPostedJobs';
import { ROUTES } from '../../config/routes';
import type { JobPostWithId } from '../../types/jobs';
import { type StatusType } from '../../enums/statuses';
import { handleAppError } from '../../utils/errorHandler';
import { jobService } from '../../services/JobService';

const AllJobsPage = () => {
  const { postedJobs, fetchPostedJobs } = useGetPostedJobs();
  const { deleteJobById } = useDeleteJob();

  const handleDelete = async (jobId: string) => {
    const res = await deleteJobById(jobId);
    if (res.success) {
      fetchPostedJobs();
    }
  };

  const changeStatus = async (id: string, status: StatusType) => {
    try {
      const response = await jobService.update({ id, status });
      if (response.success) {
        fetchPostedJobs();
      }
    } catch (error) {
      handleAppError(error);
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
        <div className="d-flex justify-items-center align-items-center gap-2">
          <i
            className="ri-delete-bin-line"
            onClick={() => handleDelete(record.id)}
          />
          {record.status === 'approved' && (
            <span
              className="underline"
              onClick={() => changeStatus(record.id, 'rejected')}
            >
              Reject
            </span>
          )}

          {(record.status === 'pending' || record.status === 'rejected') && (
            <span
              className="underline"
              onClick={() => changeStatus(record.id, 'approved')}
            >
              Approve
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between">
        <PageTitle title="All Jobs" />
        <button className="primary-outlined-btn">
          <Link to={ROUTES.postedJobsNew}>New Job</Link>
        </button>
      </div>

      <Table key="id" columns={columns} dataSource={postedJobs} />
    </div>
  );
};

export default AllJobsPage;
