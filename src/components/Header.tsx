interface HeaderProps {
  collapsed: boolean;
  toggleCollapse: () => void;
  userName: string;
}

const Header = ({ collapsed, toggleCollapse, userName }: HeaderProps) => (
  <header className="header d-flex justify-content-between">
    <div className="d-flex justify-items-center gap-2">
      {collapsed ? (
        <i className="ri-menu-2-fill" onClick={toggleCollapse} />
      ) : (
        <i className="ri-close-line" onClick={toggleCollapse} />
      )}
      <span className="logo">Jobs Application Site</span>
    </div>
    <div className="d-flex gap-1 align-items-center">
      <i className="ri-notification-line mx-5" />

      <span>{userName}</span>
      <i className="ri-shield-user-line" />
    </div>
  </header>
);

export default Header;
