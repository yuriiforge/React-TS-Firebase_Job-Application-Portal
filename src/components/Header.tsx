import { useEffect, useState } from 'react';
import { Badge, Dropdown, List, Typography } from 'antd';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import {
  notificationsService,
  type Notification,
} from '../services/NotificationsService';

interface HeaderProps {
  collapsed: boolean;
  toggleCollapse: () => void;
  userName: string;
}

const Header = ({ collapsed, toggleCollapse, userName }: HeaderProps) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const user = getUserFromLocalStorage();
    if (!user?.id) return;

    const unsubscribe = notificationsService.listenToUserNotifications(
      user.id,
      (fetchedNotifications) => {
        setNotifications(fetchedNotifications);
      }
    );

    return () => unsubscribe();
  }, []);

  const unreadCount = notifications.filter((n) => n.status === 'unread').length;

  const notificationMenu = (
    <List
      style={{ width: 300, maxHeight: 400, overflowY: 'auto' }}
      dataSource={notifications}
      renderItem={(item) => (
        <List.Item
          style={{
            backgroundColor:
              item.status === 'unread' ? '#e6f7ff' : 'transparent',
          }}
        >
          <List.Item.Meta
            title={<Typography.Text>{item.title}</Typography.Text>}
            description={item.createdAt}
          />
        </List.Item>
      )}
    />
  );

  return (
    <header className="header d-flex justify-content-between align-items-center p-2">
      <div className="d-flex align-items-center gap-2">
        {collapsed ? (
          <i className="ri-menu-2-fill" onClick={toggleCollapse} />
        ) : (
          <i className="ri-close-line" onClick={toggleCollapse} />
        )}
        <span className="logo">Jobs Application Site</span>
      </div>

      <div className="d-flex align-items-center gap-3">
        <Dropdown
          menu={{ items: [{ key: '1', label: notificationMenu }] }}
          trigger={['click']}
          placement="bottomRight"
        >
          <Badge count={unreadCount}>
            <i
              className="ri-notification-line"
              style={{ fontSize: 20, cursor: 'pointer', color: 'white' }}
            />
          </Badge>
        </Dropdown>

        <span>{userName}</span>
        <i className="ri-shield-user-line" />
      </div>
    </header>
  );
};

export default Header;
