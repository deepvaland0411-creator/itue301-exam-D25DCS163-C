const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

// Middlewares
const requestLogger = require('./middlewares/requestLogger');
const errorHandler = require('./middlewares/errorHandler');

// Routes
const booksRouter = require('./routes/books');
const borrowingsRouter = require('./routes/borrowings');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/library_book_db';

// 1. Standard Middlewares
app.use(cors());
app.use(express.json());

// 2. Custom Global Request Logger Middleware (Task 3)
app.use(requestLogger);

// 3. API Routes (Task 3 & 4)
app.use('/api/v1/books', booksRouter);
app.use('/api/v1/borrowings', borrowingsRouter);

// Health Check / Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Library Book Management System Backend API is running (ITUE301 Exam)',
    endpoints: {
      books: 'GET /api/v1/books',
      borrowings_get: 'GET /api/v1/borrowings',
      borrowings_post: 'POST /api/v1/borrowings'
    }
  });
});

// 4. Handle 404 Not Found Routes
app.use((req, res, next) => {
  const error = new Error(`Resource not found on endpoint: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// 5. Global Error Handling Middleware (Last Middleware in App - Task 3)
app.use(errorHandler);

// Database Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB.');
  })
  .catch((err) => {
    console.warn('MongoDB note (Task 5 will activate DB):', err.message);
  });

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
