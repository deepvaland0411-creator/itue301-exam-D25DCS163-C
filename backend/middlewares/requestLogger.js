/**
 * Custom requestLogger Middleware
 * Logs: [METHOD] [PATH] [TIMESTAMP]
 * Example: [GET] /api/v1/borrowings [2026-08-20T10:15:20.000Z]
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const path = req.originalUrl || req.url;
  console.log(`[${req.method}] ${path} [${timestamp}]`);
  next();
};

module.exports = requestLogger;
