import { Link, useNavigate } from 'react-router-dom';
import PageTitle from '../../../components/PageTitle';
import { ROUTES } from '../../../routes';
import useGetPostedJobs from '../../../hooks/useGetPostedJobs';
import { Table } from 'antd';
import type { JobPostWithId } from '../../../types/jobs';

const PostedJobsPage = () => {
  const { postedJobs } = useGetPostedJobs();
  const navigate = useNavigate();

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
        <div className="d-flex gap-2">
          <i
            className="ri-pencil-line "
            onClick={() => navigate(ROUTES.jobsEdit(record.id))}
          />
          <i className="ri-delete-bin-line " />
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
    </div>
  );
};

export default PostedJobsPage;
