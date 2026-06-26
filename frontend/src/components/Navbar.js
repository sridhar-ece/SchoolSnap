import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="logo-icon">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <span>SchoolSnap</span>
        </Link>

        {/* Mobile Toggle */}
        <button 
          className={`mobile-toggle ${mobileMenuOpen ? "active" : ""}`} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <nav className={`navbar-nav ${mobileMenuOpen ? "active" : ""}`}>
          <ul className="nav-list">
            {!token ? (
              <>
                <li>
                  <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Home</Link>
                </li>
                <li>
                  <Link to="/register" className={`nav-link ${isActive("/register") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Order Package</Link>
                </li>
                <li>
                  <Link to="/orders" className={`nav-link ${isActive("/orders") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Find My Photos</Link>
                </li>
                <li className="nav-btn-li">
                  <Link to="/login" className="btn-login" onClick={() => setMobileMenuOpen(false)}>Portal Login</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/dashboard" className={`nav-link ${isActive("/dashboard") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
                </li>
                <li>
                  <Link to="/orders" className={`nav-link ${isActive("/orders") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Orders</Link>
                </li>
                <li>
                  <Link to="/photographer" className={`nav-link ${isActive("/photographer") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Photographer</Link>
                </li>
                <li>
                  <Link to="/upload" className={`nav-link ${isActive("/upload") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Upload</Link>
                </li>
                <li>
                  <Link to="/admin" className={`nav-link ${isActive("/admin") ? "active" : ""}`} onClick={() => setMobileMenuOpen(false)}>Admin</Link>
                </li>
                <li className="nav-btn-li">
                  <button onClick={handleLogout} className="btn-logout">
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;