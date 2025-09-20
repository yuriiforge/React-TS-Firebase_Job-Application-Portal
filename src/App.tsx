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

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: ROUTES.home,
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '',
        element: <HomePage />,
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
