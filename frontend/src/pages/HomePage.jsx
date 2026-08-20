import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="page-container home-page">
      <header className="hero-section">
        <div className="hero-badge">CSPIT-IT • ITUE301</div>
        <h1 className="hero-title">Library Book Management System</h1>
        <p className="hero-subtitle">
          A centralized portal to digitize, organize, and manage college library books, members, and borrowing transactions with real-time status tracking.
        </p>
        <div className="hero-actions">
          <Link to="/books" className="btn btn-primary">
            Explore Book Catalog 📖
          </Link>
          <Link to="/borrow" className="btn btn-secondary">
            Borrowing Records 🔄
          </Link>
        </div>
      </header>

      <section className="dashboard-grid">
        <div className="feature-card">
          <div className="feature-icon">📚</div>
          <h3>Book Inventory</h3>
          <p>
            Track books with title, author, category, ISBN, and instant visual availability indicators.
          </p>
          <Link to="/books" className="card-link">View Books &rarr;</Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">👥</div>
          <h3>Member Management</h3>
          <p>
            Maintain student and faculty member profiles with name, email, contact, and department.
          </p>
          <span className="card-tag">Student & Faculty Hub</span>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📑</div>
          <h3>Borrowing & Returns</h3>
          <p>
            Manage issuing and return cycles with real-time status monitoring for borrowed, returned, and overdue books.
          </p>
          <Link to="/borrow" className="card-link">Manage Records &rarr;</Link>
        </div>
      </section>

      <section className="info-box">
        <h3>System Overview & Architecture</h3>
        <p>
          Built using <strong>React</strong> component-driven architecture on the frontend, powered by <strong>Express.js</strong> and <strong>MongoDB (Mongoose)</strong> on the backend.
        </p>
      </section>
    </div>
  );
}

export default HomePage;
