/**
 * File: utils/AppError.js
 * Purpose: Carries an expected HTTP status and safe public message.
 * Used by: Controllers, validators, middleware and the global error handler.
 */
class AppError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
  }
}

module.exports = AppError;
