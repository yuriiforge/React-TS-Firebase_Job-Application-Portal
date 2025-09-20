import { Outlet, useNavigate } from 'react-router-dom';
import { LocalStorageNames } from '../enums/local-storage';
import { ROUTES } from '../routes';
import { useState } from 'react';

const Layout = () => {
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState<boolean>(false);

  const userString = localStorage.getItem(LocalStorageNames.User);
  const user = userString ? JSON.parse(userString) : null;

  const userMenu = [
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

  return (
    <div className="layout">
      <aside className="sidebar">
        <div
          className="menu"
          style={{
            width: collapsed ? '50px' : '150px',
          }}
        >
          {userMenu.map((item, index) => {
            const isActive = window.location.pathname === item.path;

            return (
              <div
                key={index}
                onClick={item.onclick}
                className={`menu-item ${isActive ? 'active-menu-item' : null}`}
              >
                {item.icon}
                {!collapsed && <span>{item.title}</span>}
              </div>
            );
          })}
        </div>
      </aside>
      <div className="content">
        <header className="header d-flex justify-content-between">
          <div className="d-flex justify-items-center gap-2">
            {collapsed ? (
              <i
                className="ri-menu-2-fill"
                onClick={() => setCollapsed(false)}
              />
            ) : (
              <i className="ri-close-line" onClick={() => setCollapsed(true)} />
            )}
            <span className="logo">Jobs Application Site</span>
          </div>
          <div className="d-flex gap-1 align-items-center">
            <i className="ri-shield-user-line" />

            <span>{user?.name}</span>
          </div>
        </header>
        <main className="body">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
