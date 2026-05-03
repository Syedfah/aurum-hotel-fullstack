import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, logout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          ✦ Aurum<span>Grand</span>
        </Link>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          <Link to="/"          onClick={() => setOpen(false)}>Home</Link>
          <Link to="/rooms"     onClick={() => setOpen(false)}>Rooms</Link>
          <Link to="/contact"   onClick={() => setOpen(false)}>Contact</Link>
          {user ? (
            <>
              <Link to="/my-bookings" onClick={() => setOpen(false)}>
                My Bookings
              </Link>
              <span className="nav-user">Hi, {user.username}</span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login"    onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className="btn-nav-register"
                onClick={() => setOpen(false)}>
                Register
              </Link>
            </>
          )}
        </div>
        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;