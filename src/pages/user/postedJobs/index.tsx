import { Link } from 'react-router-dom';
import PageTitle from '../../../components/PageTitle';
import { ROUTES } from '../../../routes';

const PostedJobsPage = () => {
  return (
    <div className="d-flex justify-content-between">
      <PageTitle title="Posted Jobs" />
      <button className="primary-outlined-btn">
        <Link to={ROUTES.postedJobsNew}>New Job</Link>
      </button>
    </div>
  );
};

export default PostedJobsPage;
