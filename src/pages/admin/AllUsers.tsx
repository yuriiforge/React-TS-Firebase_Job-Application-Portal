import { Table } from 'antd';
import PageTitle from '../../components/PageTitle';
import useFetchAllUsers from '../../hooks/useFetchAllUsers';

const AllUsersPage = () => {
  const { users } = useFetchAllUsers();

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'User Id',
      dataIndex: 'id',
    },
    {
      title: 'Status',
      dataIndex: 'status',
    },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between">
        <PageTitle title="All Users" />
      </div>

      <Table columns={columns} dataSource={users} />
    </div>
  );
};

export default AllUsersPage;
