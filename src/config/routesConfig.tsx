import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ROUTES } from './routes';
import ProtectedRoute from '../components/ProtectedRoute';
import { Layout } from 'antd';
import PublicRoute from '../components/PublicRoute';
import AllJobsPage from '../pages/admin/AllJobs';
import AllUsersPage from '../pages/admin/AllUsers';
import HomePage from '../pages/Home';
import JobDescriptionPage from '../pages/JobDescription';
import LoginPage from '../pages/Login';
import RegisterPage from '../pages/Register';
import AppliedJobsPage from '../pages/user/AppliedJobs';
import PostedJobsPage from '../pages/user/postedJobs';
import NewEditJob from '../pages/user/postedJobs/NewEditJob';
import Profile from '../pages/user/profile';

export const router = createBrowserRouter([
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
