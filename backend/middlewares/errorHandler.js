/**
 * Global Error-Handling Middleware
 * Formats operational, Mongoose validation, cast, and duplicate key errors
 * into structured, readable JSON responses without exposing raw internal error stacks.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  let message = err.message || 'Internal Server Error';

  // 1. Mongoose Validation Error (Missing required fields, invalid enum)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(err.errors).map((val) => val.message);
    message = `Validation Error: ${messages.join(' | ')}`;
  }

  // 2. Mongoose Bad ObjectId / Cast Error
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid format for field "${err.path}": ${err.value}`;
  }

  // 3. Mongoose Duplicate Key Error (code 11000)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {})[0];
    message = `Duplicate Error: A record with this ${field} "${err.keyValue[field]}" already exists.`;
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message: message,
      statusCode: statusCode,
      timestamp: new Date().toISOString()
    }
  });
};

module.exports = errorHandler;
