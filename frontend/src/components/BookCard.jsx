import React from 'react';

/**
 * BookCard Component
 * Accepts props: title, author, category, available (and optional isbn)
 * Displays all four required values with distinct visual styles based on availability.
 */
function BookCard({ title, author, category, available, isbn }) {
  return (
    <div className={`book-card ${available ? 'card-available' : 'card-unavailable'}`}>
      <div className="book-card-header">
        <span className="book-category">{category}</span>
        <span className={`status-badge ${available ? 'status-available' : 'status-unavailable'}`}>
          {available ? 'Available' : 'Not Available'}
        </span>
      </div>

      <div className="book-card-body">
        <h3 className="book-title">{title}</h3>
        <p className="book-author">
          <span className="label">Author:</span> {author}
        </p>
        <p className="book-category-text">
          <span className="label">Category:</span> {category}
        </p>
        {isbn && (
          <p className="book-isbn">
            <span className="label">ISBN:</span> <code>{isbn}</code>
          </p>
        )}
      </div>

      <div className="book-card-footer">
        <div className="status-indicator">
          <span className={`indicator-dot ${available ? 'dot-green' : 'dot-red'}`}></span>
          <span className="status-text">
            Status: <strong>{available ? 'Available' : 'Not Available'}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
