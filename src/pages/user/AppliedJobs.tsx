import { Table } from 'antd';
import PageTitle from '../../components/PageTitle';
import useGetAppliedJobs from '../../hooks/useAppliedJobs';

const AppliedJobsPage = () => {
  const { appliedJobs } = useGetAppliedJobs();

  const columns = [
    {
      title: 'Job',
      dataIndex: 'jobTitle',
    },

    {
      title: 'Company',
      dataIndex: 'companyName',
    },

    {
      title: 'Applied On',
      dataIndex: 'postedOn',
    },
    {
      title: 'Status',
      dataIndex: 'status',
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between">
        <PageTitle title="Posted Jobs" />
      </div>

      <Table key="id" columns={columns} dataSource={appliedJobs} />
    </div>
  );
};

export default AppliedJobsPage;
