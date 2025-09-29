import { Outlet, useNavigate } from 'react-router-dom';
import { LocalStorageNames } from '../enums/local-storage';
import { ROUTES } from '../config/routes';
import { useEffect, useState, type ReactNode } from 'react';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import Header from './Header';
import Sidebar from './Sidebar';
import useUserData from '../hooks/useUserData';

export interface MenuItem {
  title: string;
  onclick: () => void;
  icon?: ReactNode;
  path?: string;
}

const Layout = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [menuToRender, setMenuToRender] = useState<MenuItem[]>([]);

  const user = getUserFromLocalStorage();
  const { userData } = useUserData();

  useEffect(() => {
    if (!userData) return;

    const userMenu: MenuItem[] = [
      {
        title: 'Home',
        onclick: () => navigate(ROUTES.home),
        icon: <i className="ri-home-3-line" />,
        path: ROUTES.home,
      },
      {
        title: 'Applied Jobs',
        onclick: () => navigate(ROUTES.appliedJobs),
        icon: <i className="ri-file-list-3-line" />,
        path: ROUTES.appliedJobs,
      },
      {
        title: 'Posted Jobs',
        onclick: () => navigate(ROUTES.postedJobs),
        icon: <i className="ri-file-list-2-line" />,
        path: ROUTES.postedJobs,
      },
      {
        title: 'Profile',
        onclick: () => navigate(ROUTES.profile),
        icon: <i className="ri-user-2-line" />,
        path: ROUTES.profile,
      },
      {
        title: 'Logout',
        onclick: () => {
          localStorage.removeItem(LocalStorageNames.User);
          navigate(ROUTES.login);
        },
        icon: <i className="ri-logout-box-r-line" />,
      },
    ];

    const adminMenu: MenuItem[] = [
      {
        title: 'Home',
        onclick: () => navigate(ROUTES.home),
        icon: <i className="ri-home-3-line" />,
        path: ROUTES.home,
      },
      {
        title: 'Applications',
        onclick: () => navigate(ROUTES.applications),
        icon: <i className="ri-file-list-3-line" />,
        path: ROUTES.applications,
      },
      {
        title: 'Jobs',
        onclick: () => navigate(ROUTES.jobs),
        icon: <i className="ri-file-list-2-line" />,
        path: ROUTES.jobs,
      },
      {
        title: 'Users',
        onclick: () => navigate(ROUTES.allUsers),
        icon: <i className="ri-user-2-line" />,
        path: ROUTES.allUsers,
      },
      {
        title: 'Logout',
        onclick: () => {
          localStorage.removeItem(LocalStorageNames.User);
          navigate(ROUTES.login);
        },
        icon: <i className="ri-logout-box-r-line" />,
      },
    ];

    setMenuToRender(userData.isAdmin ? adminMenu : userMenu);
  }, [userData, navigate]);

  return (
    <div className="layout">
      <Sidebar collapsed={collapsed} menuItems={menuToRender} />
      <div className="content">
        <Header
          collapsed={collapsed}
          toggleCollapse={() => setCollapsed(!collapsed)}
          userName={user?.name || ''}
        />
        <main className="body">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
