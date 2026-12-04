export class AppError extends Error {
  constructor(message, statusCode = 500, errors = {}) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

// Central error handler returning { success: false, message, errors }
export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let errors = err.errors || {};

  // Invalid JSON body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON payload';
    errors = {};
  }

  // Invalid MongoDB ObjectId (e.g. GET /api/employees/invalid-id)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path === '_id' ? 'employee ID' : err.path}`;
    errors = { [err.path === '_id' ? 'id' : err.path]: message };
  }

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    errors = Object.values(err.errors).reduce((acc, item) => {
      acc[item.path] = item.message;
      return acc;
    }, {});
  }

  // MongoDB duplicate key error (e.g. unique email)
  if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyValue || {})[0] || 'email';
    message = `${duplicateField.charAt(0).toUpperCase() + duplicateField.slice(1)} already exists`;
    errors = { [duplicateField]: message };
  }

  if (statusCode === 500) {
    console.error(err);
    message = 'Internal server error';
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};
