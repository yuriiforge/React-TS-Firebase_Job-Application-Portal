import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import HomePage from './pages/Home';
import { ROUTES } from './routes';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import { useSelector } from 'react-redux';
import { type RootState } from './redux/store';
import Loader from './components/Loader';
import './stylesheets/custom-components.css';
import './stylesheets/layout.css';
import Layout from './components/Layout';
import Profile from './pages/user/profile';
import PostedJobsPage from './pages/user/postedJobs';
import NewEditJob from './pages/user/postedJobs/NewEditJob';
import AllJobsPage from './pages/admin/AllJobs';
import AllUsersPage from './pages/admin/AllUsers';
import JobDescriptionPage from './pages/JobDescription';
import AppliedJobsPage from './pages/user/AppliedJobs';

const router = createBrowserRouter([
  {
    path: ROUTES.base,
    element: <Navigate to={ROUTES.login} replace />,
  },
  {
    path: ROUTES.base,
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        path: ROUTES.home,
        element: <HomePage />,
      },
      {
        path: ROUTES.jobDescriptionId,
        element: <JobDescriptionPage />,
      },
      {
        path: ROUTES.profile,
        element: <Profile />,
      },
      {
        path: ROUTES.postedJobs,
        element: <PostedJobsPage />,
      },
      {
        path: ROUTES.appliedJobs,
        element: <AppliedJobsPage />,
      },
      {
        path: ROUTES.postedJobsNew,
        element: <NewEditJob />,
      },
      {
        path: ROUTES.postedJobsEdit,
        element: <NewEditJob />,
      },
      {
        path: ROUTES.jobs,
        element: <AllJobsPage />,
      },
      {
        path: ROUTES.allUsers,
        element: <AllUsersPage />,
      },
    ],
  },
  {
    index: true,
    path: ROUTES.login,
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: ROUTES.register,
    element: (
      <PublicRoute>
        <RegisterPage />
      </PublicRoute>
    ),
  },
]);

const App = () => {
  const { loading } = useSelector((s: RootState) => s.alert);

  return (
    <>
      {loading && <Loader />}
      <RouterProvider router={router} />;
    </>
  );
};

export default App;
