import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';

function BooksPage() {
  // --- Task 4: Three required states (data, loading, error) ---
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & Search states
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterAvailability, setFilterAvailability] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch books asynchronously using GET /api/v1/books
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);

      // Consume Express REST API from Task 3
      // Tries direct port first, falls back to relative proxy path
      const apiUrl = 'http://localhost:5000/api/v1/books';
      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      // Ensure data array extracted properly from API response
      const booksList = Array.isArray(result.data) ? result.data : Array.isArray(result) ? result : [];
      setData(booksList);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError(err.message || 'Failed to fetch book records from backend API.');
    } finally {
      setLoading(false);
    }
  };

  // Task 4: useEffect hook to execute API request on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  // Compute categories from dynamic API data
  const categories = ['All', ...new Set(data.map((b) => b.category).filter(Boolean))];

  // Dynamic filtering on API data
  const filteredBooks = data.filter((book) => {
    const matchesCategory =
      filterCategory === 'All' || book.category === filterCategory;
    const matchesAvailability =
      filterAvailability === 'All'
        ? true
        : filterAvailability === 'available'
        ? book.available === true
        : book.available === false;
    const matchesSearch =
      (book.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (book.author || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (book.isbn || '').toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesAvailability && matchesSearch;
  });

  const availableCount = data.filter((b) => b.available).length;
  const unavailableCount = data.length - availableCount;

  return (
    <div className="page-container books-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Library Book Catalog</h1>
          <p className="page-subtitle">
            Dynamic catalog fetched live from Express REST API (<code>GET /api/v1/books</code>).
          </p>
        </div>

        {!loading && !error && (
          <div className="stats-pill-group">
            <span className="stats-pill stats-pill-total">Total: {data.length}</span>
            <span className="stats-pill stats-pill-available">Available: {availableCount}</span>
            <span className="stats-pill stats-pill-unavailable">Not Available: {unavailableCount}</span>
          </div>
        )}
      </div>

      {/* 1. Loading State Display */}
      {loading && (
        <div className="state-card loading-card">
          <div className="spinner"></div>
          <h3>Loading Book Inventory...</h3>
          <p>Fetching real-time book records from Express backend API (<code>/api/v1/books</code>)...</p>
        </div>
      )}

      {/* 2. Error State Display */}
      {error && !loading && (
        <div className="state-card error-card">
          <div className="error-icon">⚠️</div>
          <h3>Failed to Load Books</h3>
          <p className="error-text">{error}</p>
          <p className="error-hint">
            Make sure the backend server is running (<code>npm start</code> or <code>node server.js</code> on port 5000).
          </p>
          <button onClick={fetchBooks} className="btn btn-retry">
            🔄 Retry Request
          </button>
        </div>
      )}

      {/* 3. Successful Data Display */}
      {!loading && !error && (
        <>
          {/* Controls: Search and Filters */}
          <div className="controls-card">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search by title, author or ISBN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filters-row">
              <div className="filter-group">
                <label htmlFor="categoryFilter">Category:</label>
                <select
                  id="categoryFilter"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="select-input"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="availabilityFilter">Availability:</label>
                <select
                  id="availabilityFilter"
                  value={filterAvailability}
                  onChange={(e) => setFilterAvailability(e.target.value)}
                  className="select-input"
                >
                  <option value="All">All Books ({data.length})</option>
                  <option value="available">Available Only ({availableCount})</option>
                  <option value="unavailable">Not Available Only ({unavailableCount})</option>
                </select>
              </div>

              <button
                onClick={fetchBooks}
                className="btn btn-refresh"
                title="Refresh books from API"
              >
                🔄 Refresh
              </button>
            </div>
          </div>

          {/* Render Book Data via BookCard */}
          {filteredBooks.length === 0 ? (
            <div className="empty-state">
              <p>No books found matching your current filter criteria.</p>
            </div>
          ) : (
            <div className="books-grid">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id || book._id || book.isbn}
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  available={book.available}
                  isbn={book.isbn}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default BooksPage;
