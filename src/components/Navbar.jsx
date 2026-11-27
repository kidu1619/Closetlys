import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span className="brand-text">
            <strong>Closetly</strong>
            <small>Smart Wardrobe</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" className="nav-link">
                  Admin
                </NavLink>
              )}
              <span className="user-pill">
                <span>{user.name}</span>
                <span className={`role-badge role-${user.role}`}>{user.role}</span>
              </span>
              <button type="button" onClick={handleLogout} className="btn btn-outline">
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Log in
              </NavLink>
              <NavLink to="/register" className="btn btn-primary">
                Create account
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
