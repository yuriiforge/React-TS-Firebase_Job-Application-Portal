import { Modal, Table } from 'antd';
import { useNavigate } from 'react-router-dom';
import type { ApplicationWithUser } from '../../../types/application';
import { useChangeApplicationStatus } from '../../../hooks/useChangeApplicationStatus';

interface Props {
  showAppliedCandidates: boolean;
  setShowAppliedCandidates: (value: boolean) => void;
  appliedCandidates: ApplicationWithUser[];
  reloadData: (jobId: string) => void;
}

const AppliedCandidates = ({
  showAppliedCandidates,
  setShowAppliedCandidates,
  appliedCandidates,
  reloadData,
}: Props) => {
  const navigate = useNavigate();

  const { changeStatus } = useChangeApplicationStatus(reloadData);

  const columns = [
    {
      title: 'Name',
      dataIndex: 'userName',
      render: (text: string, record: ApplicationWithUser) => {
        return (
          <span
            className="underline"
            onClick={() => navigate(`/profile/${record.userId}`)}
          >
            {text}
          </span>
        );
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Phone',
      dataIndex: 'phoneNumber',
    },
    {
      title: 'Status',
      dataIndex: 'status',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      render: (_: unknown, record: ApplicationWithUser) => {
        return (
          <div>
            {record.status === 'pending' && (
              <>
                <span
                  className="underline"
                  onClick={() => changeStatus(record, 'approved')}
                >
                  Approve
                </span>
                <span
                  className="underline mx-2"
                  onClick={() => changeStatus(record, 'rejected')}
                >
                  Reject
                </span>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div>
      <Modal
        title="Applied Candidates"
        open={showAppliedCandidates}
        onCancel={() => setShowAppliedCandidates(false)}
        footer={null}
        width={1000}
      >
        <Table columns={columns} dataSource={appliedCandidates} rowKey="id" />
      </Modal>
    </div>
  );
};

export default AppliedCandidates;
