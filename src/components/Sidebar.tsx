import type { MenuItem } from './Layout';

interface SidebarProps {
  collapsed: boolean;
  menuItems: MenuItem[];
}

const Sidebar = ({ collapsed, menuItems }: SidebarProps) => {
  const location = window.location.pathname;

  return (
    <aside className="sidebar">
      <div className="menu" style={{ width: collapsed ? '50px' : '150px' }}>
        {menuItems.map((item, index) => {
          const isActive = location === item.path;

          return (
            <div
              key={index}
              onClick={item.onclick}
              className={`menu-item ${isActive ? 'active-menu-item' : ''}`}
            >
              {item.icon}
              {!collapsed && <span>{item.title}</span>}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
