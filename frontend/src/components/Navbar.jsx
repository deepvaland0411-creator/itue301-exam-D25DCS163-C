import React from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📚</span>
          <span className="brand-title">Library Book Management</span>
        </Link>

        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/books"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Books
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/borrow"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Borrowing
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
