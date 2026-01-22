import { Link } from "react-router-dom";

function Header({ role, setRole }) {
  const logout = () => {
    setRole(null);
  };

  return (
    <header className="app-header">
      <div className="nav-container">
        {/* Logo */}
        <div className="logo">📰 NewsPortal</div>

        {/* Links */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

          {!role && (
            <>
              <Link to="/login/admin" className="login-btn admin">
                Admin Login
              </Link>
              <Link to="/login/user" className="login-btn user">
                User Login
              </Link>
            </>
          )}

          {role && (
            <>
              <span className="role-text">
                {role.toUpperCase()}
              </span>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
