/**
 * File: config/database.js
 * Purpose: Opens and closes the single Mongoose connection used by the API.
 * Used by: server.js during startup and graceful shutdown.
 * Input/Output: Reads MONGODB_URI and returns the active Mongoose connection.
 * Security: The connection string stays in server-side environment variables.
 */
const mongoose = require('mongoose');

/** Connects to MongoDB with conservative startup timeouts. */
async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  return mongoose.connection;
}

/** Closes the active MongoDB connection during a controlled shutdown. */
async function disconnectDatabase() {
  await mongoose.connection.close();
}

module.exports = { connectDatabase, disconnectDatabase };
