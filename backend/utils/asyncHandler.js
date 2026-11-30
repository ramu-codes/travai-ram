/**
 * File: utils/asyncHandler.js
 * Purpose: Sends rejected async route handlers to Express error middleware.
 * Used by: Every asynchronous controller exposed by a route.
 */
function asyncHandler(handler) {
  return function handledRequest(req, res, next) {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

module.exports = asyncHandler;
