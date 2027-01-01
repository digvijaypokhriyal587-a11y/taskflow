import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../store/AuthContext';

export function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link to="/tasks" className="brand-link">
          TaskFlow
        </Link>
        <nav className="nav-links">
          <NavLink to="/tasks">Tasks</NavLink>
          {isAuthenticated ? (
            <>
              <span className="nav-user">{user?.username}</span>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>
      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}