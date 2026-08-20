import React, { useState } from 'react';

// Sample existing books for dropdown / reference
const AVAILABLE_BOOKS = [
  'Clean Code: A Handbook of Agile Software Craftsmanship',
  'Design Patterns: Elements of Reusable Object-Oriented Software',
  'Full Stack React Projects',
  'Database System Concepts',
  'Introduction to Algorithms (CLRS)',
  'Node.js Design Patterns'
];

// Initial borrowing records
const INITIAL_BORROWINGS = [
  {
    id: 'BOR-101',
    memberName: 'Aarav Sharma',
    bookTitle: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    borrowDate: '2026-08-01',
    returnDate: '2026-08-15',
    status: 'returned'
  },
  {
    id: 'BOR-102',
    memberName: 'Priya Patel',
    bookTitle: 'Introduction to Algorithms (CLRS)',
    borrowDate: '2026-08-10',
    returnDate: '2026-08-24',
    status: 'borrowed'
  },
  {
    id: 'BOR-103',
    memberName: 'Rohan Shah',
    bookTitle: 'Node.js Design Patterns',
    borrowDate: '2026-07-20',
    returnDate: '2026-08-03',
    status: 'overdue'
  }
];

function BorrowPage() {
  // --- Task 2: State Management for Controlled Borrowing Form ---
  const [memberName, setMemberName] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [borrowDate, setBorrowDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [returnDate, setReturnDate] = useState('');

  // Records list state
  const [borrowings, setBorrowings] = useState(INITIAL_BORROWINGS);
  const [filterStatus, setFilterStatus] = useState('All');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Handle Form Submission (Controlled Component Submission)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!memberName.trim() || !bookTitle.trim() || !borrowDate || !returnDate) {
      setErrorMessage('Please fill out all fields before submitting.');
      setSuccessMessage('');
      return;
    }

    if (new Date(returnDate) < new Date(borrowDate)) {
      setErrorMessage('Return date cannot be earlier than borrow date.');
      setSuccessMessage('');
      return;
    }

    // Create new record
    const newBorrowing = {
      id: `BOR-${Math.floor(100 + Math.random() * 900)}`,
      memberName: memberName.trim(),
      bookTitle: bookTitle.trim(),
      borrowDate: borrowDate,
      returnDate: returnDate,
      status: 'borrowed'
    };

    // Update state
    setBorrowings([newBorrowing, ...borrowings]);
    setSuccessMessage(`Successfully registered borrowing for "${bookTitle}" by ${memberName}!`);
    setErrorMessage('');

    // Reset controlled inputs
    setMemberName('');
    setBookTitle('');
    setReturnDate('');
  };

  const filteredRecords = borrowings.filter((record) => {
    if (filterStatus === 'All') return true;
    return record.status === filterStatus;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'borrowed':
        return 'badge-borrowed';
      case 'returned':
        return 'badge-returned';
      case 'overdue':
        return 'badge-overdue';
      default:
        return '';
    }
  };

  return (
    <div className="page-container borrow-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Borrow Book Management</h1>
          <p className="page-subtitle">
            Issue books to library members and track current borrowings in real-time.
          </p>
        </div>
      </div>

      {/* Task 2: Borrowing Form & Live State Display Section */}
      <div className="borrow-layout-grid">
        {/* Controlled Form */}
        <div className="form-card">
          <h2 className="section-heading">Issue / Borrow a Book</h2>
          <p className="form-description">
            Fill out the member and book details below to record a new loan.
          </p>

          {successMessage && (
            <div className="alert alert-success">
              ✅ {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="alert alert-error">
              ⚠️ {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="borrow-form">
            {/* 1. Member Name (Controlled input) */}
            <div className="form-group">
              <label htmlFor="memberName">
                Member Name <span className="required">*</span>
              </label>
              <input
                id="memberName"
                type="text"
                className="form-control"
                placeholder="e.g. Aarav Sharma"
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                required
              />
            </div>

            {/* 2. Book Title (Controlled select/input) */}
            <div className="form-group">
              <label htmlFor="bookTitle">
                Book Title <span className="required">*</span>
              </label>
              <input
                id="bookTitle"
                type="text"
                list="booksList"
                className="form-control"
                placeholder="Select or type book title..."
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                required
              />
              <datalist id="booksList">
                {AVAILABLE_BOOKS.map((title, idx) => (
                  <option key={idx} value={title} />
                ))}
              </datalist>
            </div>

            <div className="form-row">
              {/* 3. Borrow Date (Controlled input) */}
              <div className="form-group half-width">
                <label htmlFor="borrowDate">
                  Borrow Date <span className="required">*</span>
                </label>
                <input
                  id="borrowDate"
                  type="date"
                  className="form-control"
                  value={borrowDate}
                  onChange={(e) => setBorrowDate(e.target.value)}
                  required
                />
              </div>

              {/* 4. Return Date (Controlled input) */}
              <div className="form-group half-width">
                <label htmlFor="returnDate">
                  Return Date <span className="required">*</span>
                </label>
                <input
                  id="returnDate"
                  type="date"
                  className="form-control"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-submit">
              Confirm & Issue Book 🚀
            </button>
          </form>
        </div>

        {/* Task 2: Live State Display / Real-time Preview */}
        <div className="preview-card">
          <h2 className="section-heading">Live Transaction Preview</h2>
          <p className="preview-subtitle">
            Values update dynamically on the page as you type (React State Management).
          </p>

          <div className="preview-box">
            <div className="preview-item">
              <span className="preview-label">Member:</span>
              <span className={`preview-val ${memberName ? 'val-active' : 'val-placeholder'}`}>
                {memberName || '(Type a member name...)'}
              </span>
            </div>

            <div className="preview-item">
              <span className="preview-label">Book Selected:</span>
              <span className={`preview-val ${bookTitle ? 'val-active' : 'val-placeholder'}`}>
                {bookTitle || '(Select or enter a book title...)'}
              </span>
            </div>

            <div className="preview-item">
              <span className="preview-label">Borrow Date:</span>
              <span className="preview-val val-active">
                {borrowDate || 'Not specified'}
              </span>
            </div>

            <div className="preview-item">
              <span className="preview-label">Return Date:</span>
              <span className={`preview-val ${returnDate ? 'val-active' : 'val-placeholder'}`}>
                {returnDate || '(Select a return date...)'}
              </span>
            </div>

            <div className="preview-item">
              <span className="preview-label">Initial Status:</span>
              <span className="status-pill badge-borrowed">BORROWED</span>
            </div>
          </div>

          <div className="state-inspect-badge">
            ⚡ <strong>Active State:</strong>{' '}
            {memberName && bookTitle
              ? `Ready to issue "${bookTitle}" to ${memberName}`
              : 'Awaiting input in form fields'}
          </div>
        </div>
      </div>

      {/* Borrowing Records List / Table */}
      <div className="records-section">
        <div className="records-header">
          <h2 className="section-heading">Current Borrowing History & Logs</h2>

          <div className="filter-group">
            <label htmlFor="borrowStatusFilter">Filter by Status:</label>
            <select
              id="borrowStatusFilter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="select-input"
            >
              <option value="All">All Statuses ({borrowings.length})</option>
              <option value="borrowed">Borrowed</option>
              <option value="returned">Returned</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="borrow-table">
            <thead>
              <tr>
                <th>Borrow ID</th>
                <th>Member Name</th>
                <th>Book Title</th>
                <th>Borrow Date</th>
                <th>Return Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>
                    No records found for status "{filterStatus}".
                  </td>
                </tr>
              ) : (
                filteredRecords.map((item) => (
                  <tr key={item.id}>
                    <td><code>{item.id}</code></td>
                    <td><strong>{item.memberName}</strong></td>
                    <td>{item.bookTitle}</td>
                    <td>{item.borrowDate}</td>
                    <td>{item.returnDate || 'Pending'}</td>
                    <td>
                      <span className={`status-pill ${getStatusBadgeClass(item.status)}`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BorrowPage;
