import { Col, Row } from 'antd';
import PageTitle from '../components/PageTitle';
import useGetPostedJobs from '../hooks/useGetPostedJobs';
import JobCard from '../components/JobCard';
import Filters from '../components/Filters';
import { useState } from 'react';

const HomePage = () => {
  const [filters, setFilters] = useState({
    location: '',
    industry: '',
    experience: '',
  });
  const { postedJobs, setPostedJobs } = useGetPostedJobs(filters);

  return (
    <div>
      <PageTitle title="Welcome to Job Applications" />

      <Filters
        filters={filters}
        setFilters={setFilters}
        setData={setPostedJobs}
      />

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
