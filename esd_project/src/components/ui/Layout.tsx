import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = React.useState(false);
  const initials = React.useMemo(() => {
    const n = user?.name || user?.email || '';
    const parts = n.split(' ').filter(Boolean);
    return (parts[0]?.[0] || '').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
  }, [user]);

  return (
    <header className="app-header">
      <div className="container-fluid">
        <div className="brand">
          <span className="brand-logo" aria-hidden>📘</span>
          <span className="brand-name">Academic ERP</span>
        </div>
        <div className="userbox">
          {isAuthenticated && (
            <>
              {user?.picture ? (
                <img className="avatar" src={user.picture} alt={user.name || user.email || 'User'} />
              ) : (
                <div className="avatar placeholder" aria-hidden>{initials || 'U'}</div>
              )}
              <div className="user-meta">
                <div className="user-name">{user?.name || user?.email}</div>
                <div className="user-sub">Signed in</div>
              </div>
              <button className="btn btn-outline btn-sm logout" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="app-footer">
    <div className="container">
      <span>© {new Date().getFullYear()} Academic ERP</span>
      <div className="footer-links">
        <a href="#privacy">Privacy</a>
        <a href="#terms">Terms</a>
      </div>
    </div>
  </footer>
);

const Layout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <div className="main-container">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
