import { RouterProvider } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { type RootState } from './redux/store';
import Loader from './components/Loader';
import './stylesheets/custom-components.css';
import './stylesheets/layout.css';
import { router } from './config/routesConfig';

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
