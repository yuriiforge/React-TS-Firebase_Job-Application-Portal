import { Col, Row } from 'antd';
import PageTitle from '../components/PageTitle';
import useGetPostedJobs from '../hooks/useGetPostedJobs';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../routes';

const HomePage = () => {
  const navigate = useNavigate();
  const { postedJobs } = useGetPostedJobs();

  return (
    <div>
      <PageTitle title="Welcome to Job Applications" />

      <Row gutter={[15, 10]} className="mt-3">
        {postedJobs.map((item) => (
          <Col key={item.id} span={8}>
            <div className="job-card">
              <h3>{item.jobTitle}</h3>
              <div className="light-divider" />

              <div className="d-flex flex-column gap-1">
                <div className="d-flex justify-content-between mt-1">
                  <span>Company</span>
                  <span>{item.companyName}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Location</span>
                  <span>{item.location}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Salary</span>
                  <span>{item.salary}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Posted On</span>
                  <span>{item.postedOn}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Last Date To Apply</span>
                  <span>{item.lastDateToApply}</span>
                </div>
              </div>

              <button
                className="primary-outlined-btn w-100 mt-2"
                onClick={() => navigate(ROUTES.jobDescription(item.id))}
              >
                Apply Now
              </button>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default HomePage;
