import { Col, Row } from 'antd';
import PageTitle from '../components/PageTitle';
import useGetPostedJobs from '../hooks/useGetPostedJobs';
import JobCard from '../components/JobCard';

const HomePage = () => {
  const { postedJobs } = useGetPostedJobs();

  return (
    <div>
      <PageTitle title="Welcome to Job Applications" />

      <Row gutter={[15, 10]} className="mt-3">
        {postedJobs.map((item) => (
          <Col key={item.id} span={8}>
            <JobCard job={item} showApplyButton={true} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default HomePage;
